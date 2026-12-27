# Bakes the bar music: python3 music.py "A Good Bass for Gambling.mp3" out.mp3   (needs ffmpeg, numpy, scipy, nara_wpe)
# The recording was made in an echoing room. The echo is predicted from the sound before it and taken out (WPE), what is left of the
# tail is turned down, and nothing here lifts quiet parts, because that brings the room back up.
# Then one seamless loop, 10% slower: the last notes ring over the first ones, and .3 s is repeated at both ends for the player's loop points.
import sys,subprocess,numpy as np
from scipy.signal import butter,sosfiltfilt,resample_poly,stft,istft,lfilter
from nara_wpe.wpe import wpe_v8
SR=44100; W=22050; src,out=sys.argv[1:3]; DRY=float(sys.argv[3]) if len(sys.argv)>3 else 1
x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',src,'-ac','2','-ar',str(W),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float).reshape(-1,2).T
N=1024; H=256; f,t,Z=stft(x,W,nperseg=N,noverlap=N-H); Z=Z.transpose(1,0,2)                       # bins, channels, frames
Y=np.stack([wpe_v8(z,taps=18,delay=4,iterations=3) for z in Z]).mean(1)
P=np.abs(Y)**2; a=10**(-60*H/W/1.1/10); late=lfilter([1-a],[1,-a],P,axis=1); D=5; late=np.pad(late,((0,0),(D,0)))[:,:-D]
G=np.sqrt(np.clip(1-DRY*1.1*late/(P+1e-12),.06,1)); G=lfilter([.6],[1,-.4],G,axis=1); Y=Y*(np.maximum(G,.22))
_,y=istft(Y,W,nperseg=N,noverlap=N-H); y=y[:x.shape[1]]; y=np.pad(y,(0,max(0,int(155.7*W)-len(y))))
A=int(.72*W); B=int(152.6*W); body=y[A:B].copy(); tail=y[B:int(155.6*W)].copy(); tail*=np.linspace(1,0,len(tail))**.5; body[:len(tail)]+=tail
body=np.concatenate([body[-W:],body,body[:W]]); body=sosfiltfilt(butter(2,5200,fs=W,output='sos'),body); body=sosfiltfilt(butter(2,60,'high',fs=W,output='sos'),body)
w=int(.12*W); e=np.sqrt(np.convolve(body**2,np.hanning(w)/np.hanning(w).sum(),'same'))+1e-4; ref=np.percentile(e,75); body*=np.minimum(1,(ref/e)**.5)      # loud plucks down only
body=body[W:-W]; p=int(.27*W); L=len(body); y=resample_poly(np.concatenate([body[-p:],body,body[:p]]),10,9); y*=10**(-3/20)/np.abs(y).max(); print('loop seconds',round(L/W/.9,5),'rms',round(float(np.sqrt((y**2).mean())),4))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(W),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','64k','-map_metadata','-1',out],input=y.astype(np.float32).tobytes(),check=True)
