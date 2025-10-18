function playSound() {
    const audio = document.getElementById('spaceAudio');
    audio.play().catch(err=> {
        console.error('Playback failed.  A user gesture may be required: ', err);
        alert('If audio did not start, click the page once and press the buttion again.');
    })
}