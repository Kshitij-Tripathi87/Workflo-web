#!/usr/bin/env bash
# Rebuild derivatives from the user's 24fps source with ffmpeg.
set -euo pipefail
film="${1:?Path to HappyWan source MP4}"
for name in idle dive return; do
 case $name in
 idle) filter="trim=end_frame=48,split[a][b];[b]reverse[b1];[a][b1]concat=n=2:v=1:a=0,setpts=2.5*PTS,fps=24";;
 dive) filter="trim=start_frame=48:end_frame=144,setpts=1.54*(PTS-STARTPTS),fps=24";;
 return) filter="trim=start_frame=48:end_frame=144,reverse,setpts=1.295*(PTS-STARTPTS),fps=24,tpad=start_duration=1:start_mode=clone";;
 esac
 ffmpeg -y -loglevel error -i "$film" -an -filter_complex "[0:v]$filter" -c:v libsvtav1 -preset 8 -svtav1-params lp=3 -crf 34 -pix_fmt yuv420p -movflags +faststart "public/media/$name-av1.mp4"
 if [ "${AV1_ONLY:-0}" = 1 ]; then continue; fi
 ffmpeg -y -loglevel error -i "$film" -an -filter_complex "[0:v]$filter" -c:v libx264 -crf 21 -preset fast -threads 4 -pix_fmt yuv420p -movflags +faststart "public/media/$name.mp4"
 if [ "$name" = idle ]; then
 ffmpeg -loglevel error -y -i public/media/idle.mp4 -vf 'scale=896:-2,fps=18' -c:v libvpx-vp9 -crf 35 -b:v 0 -threads 4 -speed 5 public/media/idle.webm
 else
 ffmpeg -y -loglevel error -i "$film" -an -filter_complex "[0:v]$filter" -c:v libvpx-vp9 -crf 30 -b:v 0 -row-mt 1 -threads 4 -speed 5 "public/media/$name.webm"
 fi
done
