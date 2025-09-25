// تأثير النقر على الصورة (نبضة)
const profileImage = document.querySelector('.profile-image');

profileImage.addEventListener('click', () => {
    profileImage.style.transform += ' scale(1.1)';
    setTimeout(() => {
        profileImage.style.transform = profileImage.style.transform.replace(' scale(1.1)', '');
    }, 200);
});
