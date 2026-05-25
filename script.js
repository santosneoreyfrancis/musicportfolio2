function playSong(file) {
  const player = document.getElementById('audioPlayer');

  player.src = file;
  player.play();
}