# Voice-over clean-up (run in a folder holding vo_raw.wav). 1) hum notches 50/100/150/200 Hz, 2) DeepFilterNet3 denoise + dereverb,
# 3) corrective EQ (voice_eq.py), 4) compression, de-essing, limiting, 5) two-pass linear loudness to -16 LUFS.
# Step 1-2: ffmpeg -i vo_raw.wav -af "bandreject=f=50:width_type=q:w=8,bandreject=f=100:width_type=q:w=10,bandreject=f=150:width_type=q:w=12,bandreject=f=200:width_type=q:w=14,highpass=f=70:poles=2" vo_nh.wav && deepFilter -m DeepFilterNet3 -o df3 vo_nh.wav
set -e
python3 /home/user/KizashiOrbis-Project-/visa_story/tools/voice_eq.py df3/vo_nh_DeepFilterNet3.wav vo_eq.wav >/dev/null
ffmpeg -loglevel error -y -i vo_eq.wav -af "acompressor=threshold=-24dB:ratio=2.5:attack=10:release=160:knee=4:makeup=1,deesser=i=0.6:m=0.6:f=0.45,alimiter=limit=0.89:attack=3:release=60,aresample=48000" vo_dyn.wav
J=$(ffmpeg -hide_banner -i vo_dyn.wav -af loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p'); set -- $(echo "$J"|python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")
ffmpeg -loglevel error -y -i vo_dyn.wav -af "loudnorm=I=-16:TP=-1.5:LRA=9:measured_I=$1:measured_TP=$2:measured_LRA=$3:measured_thresh=$4:offset=$5:linear=true,aresample=48000" vo_final.wav
