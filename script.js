// Select main product image
let imgPro = document.getElementById('imgPro');

// Select all gallery control buttons (dots)
let buttons = document.querySelectorAll('.btn');

// Loop through each button
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove "active" class from all buttons
    buttons.forEach(b => b.classList.remove('active'));

    // Add "active" class to the clicked button
    btn.classList.add('active');

    // Change product image based on data-img attribute
    const newImg = btn.dataset.img;
    imgPro.src = newImg;
  });
});

