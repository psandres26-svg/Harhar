const envelope = document.getElementById('envelopeWrapper');
const letterPage = document.getElementById('letterPage');
const closeBtn = document.getElementById('closeBtn');
const music = document.getElementById('bg-music');

envelope.addEventListener('click', () => {
    // 1. Open the envelope flap
    envelope.classList.add('open');
    
    // 2. Wait for flap animation, then slide down the "New Page"
    setTimeout(() => {
        letterPage.classList.add('active');
        music.play().catch(e => console.log("Audio needs user interaction"));
    }, 600);
});

closeBtn.addEventListener('click', () => {
    // Slide the page back up
    letterPage.classList.remove('active');
    
    // Reset the envelope after the page is gone
    setTimeout(() => {
        envelope.classList.remove('open');
        music.pause();
        music.currentTime = 0;
    }, 800);
});
// Keep track of the currently playing image song
let currentImageSong = new Audio();

const pics = document.querySelectorAll('.zoom-pic');
const bgMusic = document.getElementById('bg-music');

pics.forEach(pic => {
    pic.addEventListener('click', function() {
        // 1. Pause the main background music
        bgMusic.pause();

        // 2. Pause and reset the previous image song if one is playing
        currentImageSong.pause();
        currentImageSong.currentTime = 0;

        // 3. Get the song file from the data attribute
        const songFile = this.getAttribute('data-song');
        
        // 4. Set the new source and play
        currentImageSong.src = songFile;
        currentImageSong.play().catch(e => console.log("Check if file path is correct: " + songFile));
    });
});

// Update the Close Button logic to stop all music
closeBtn.addEventListener('click', () => {
    letterPage.classList.remove('active');
    
    setTimeout(() => {
        envelope.classList.remove('open');
        bgMusic.pause();
        bgMusic.currentTime = 0;
        currentImageSong.pause();
        currentImageSong.currentTime = 0;
    }, 800);
});