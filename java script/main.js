document.querySelectorAll('.btndetail').forEach(item => {
    item.addEventListener('click', (e) => {
        let parent = e.target.parentNode.parentNode;

        let gambar = parent.querySelector('.card-img-top').src;
        let descript = parent.querySelector('.card-text').innerHTML;


        let tombolModal = document.querySelector ('.btnModal');
        tombolModal.click ();


        document.querySelector('.modalTitle').innerHTML = descript;
        let image = document.createElement('img');
        image.src = gambar;
        image.classList.add('w-100');
        document.querySelector('.modalImage').innerHTML = '';
        document.querySelector('.modalImage').appendChild(image);
        document.querySelector('.modaldeskripsi').innerHTML = 'deskripsi';
        document.querySelector('.modaladmin').innerHTML = 'admin';
        
        const nope = '6281226552517'
        let pesan = 'httpa://api.whatsapp.com/send?phone=${nope}&text=halo kak..saya mau order produk ini ${gambar}';

        document.querySelector('.btnBeli').href=pesan
    });
});