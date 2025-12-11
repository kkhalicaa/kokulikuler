document.addEventListener('DOMContentLoaded', () => {
    // Fungsi yang dijalankan setelah semua elemen HTML dimuat

    // Data resep
    const recipes = {
        'Gudeg Jogja': {
            image: 'pacheholder-gudeg.jpeg',
            description: 'Nangka muda dimasak dengan santan dan gula merah hingga manis gurih.',
            ingredients: [
                '1 kg nangka muda',
                '500 ml santan',
                '200 g gula merah',
                'Bumbu: bawang merah, bawang putih, kemiri, ketumbar, daun salam'
            ],
            steps: [
                'Rebus nangka muda hingga empuk.',
                'Tumis bumbu halus hingga harum.',
                'Masukkan nangka, santan, dan gula merah.',
                'Masak dengan api kecil hingga bumbu meresap.'
            ]
        },
        'Rendang Daging': {
            image: 'pacheholder-rendang.jpeg',
            description: 'Daging sapi dimasak dengan bumbu kaya rempah selama berjam-jam.',
            ingredients: [
                '1 kg daging sapi',
                '500 ml santan',
                'Bumbu: bawang merah, bawang putih, cabai, jahe, lengkuas, serai, daun jeruk'
            ],
            steps: [
                'Tumis bumbu halus hingga harum.',
                'Masukkan daging, aduk hingga berubah warna.',
                'Tuang santan, masak dengan api kecil.',
                'Aduk sesekali hingga santan mengering dan bumbu meresap.'
            ]
        },
        'Ayam Betutu': {
            image: 'pacheholder-betutu.jpeg',
            description: 'Ayam utuh dengan bumbu basa genep yang pedas dan aromatik khas Pulau Dewata.',
            ingredients: [
                '1 ekor ayam utuh',
                'Bumbu basa genep: bawang merah, bawang putih, cabai, kemiri, ketumbar, terasi, kencur, jahe, kunyit'
            ],
            steps: [
                'Haluskan semua bumbu.',
                'Lumuri ayam dengan bumbu.',
                'Bungkus ayam dengan daun pisang.',
                'Panggang atau kukus hingga matang.'
            ]
        },
        'Coto Makassar': {
            image: 'placeholder-coto.jpeg',
            description: 'Sup daging sapi yang kental, kaya bumbu kacang dan rempah.',
            ingredients: [
                '1 kg daging sapi',
                '200 g kacang tanah',
                'Bumbu: bawang merah, bawang putih, kemiri, ketumbar, lengkuas, serai'
            ],
            steps: [
                'Rebus daging hingga empuk.',
                'Tumis bumbu halus, tambahkan kacang.',
                'Masukkan ke dalam kuah daging.',
                'Masak hingga bumbu meresap.'
            ]
        },
        'Nasi Goreng': {
            image: 'placeholder-nasi-goreng.jpeg',
            description: 'Nasi goreng khas Indonesia dengan bumbu rempah yang gurih.',
            ingredients: [
                '2 piring nasi putih',
                '2 butir telur',
                '100 g ayam atau udang',
                'Bumbu: bawang merah, bawang putih, cabai, kecap manis, garam'
            ],
            steps: [
                'Panaskan minyak, tumis bumbu halus.',
                'Masukkan ayam/udang, tumis hingga matang.',
                'Tambahkan telur, orak-arik.',
                'Masukkan nasi, aduk dengan kecap.',
                'Sajikan panas.'
            ]
        },
        'Sate Ayam': {
            image: 'placeholder-sate-ayam.jpeg',
            description: 'Sate ayam dengan bumbu kacang yang lezat.',
            ingredients: [
                '500 g daging ayam',
                '200 g kacang tanah',
                'Bumbu: bawang putih, ketumbar, kecap manis, cabai'
            ],
            steps: [
                'Potong ayam, tusuk dengan bambu.',
                'Haluskan kacang tanah untuk bumbu.',
                'Bakar sate hingga matang.',
                'Siram dengan bumbu kacang.'
            ]
        },
        'Bakso': {
            image: 'placeholder-bakso.jpeg',
            description: 'Bakso daging sapi dengan kuah kaldu yang gurih.',
            ingredients: [
                '500 g daging sapi giling',
                'Tepung tapioka',
                'Bawang putih, garam, merica',
                'Kuah: tulang sapi, bawang merah, seledri'
            ],
            steps: [
                'Campur daging dengan bumbu dan tepung.',
                'Bentuk bulatan, rebus hingga mengapung.',
                'Rebus tulang untuk kuah.',
                'Sajikan bakso dalam kuah panas.'
            ]
        },
        'Pempek': {
            image: 'placeholder-pempek.jpeg',
            description: 'Pempek ikan khas Palembang dengan kuah cuko.',
            ingredients: [
                '500 g ikan tenggiri',
                'Tepung sagu',
                'Bawang putih, garam',
                'Cuko: cabai, gula, air asam'
            ],
            steps: [
                'Haluskan ikan, campur dengan tepung.',
                'Bentuk adonan, goreng hingga matang.',
                'Rebus bahan cuko.',
                'Sajikan pempek dengan cuko.'
            ]
        },
        'Gado-Gado': {
            image: 'placeholder-gado-gado.jpeg',
            description: 'Salad sayuran dengan bumbu kacang khas Jakarta.',
            ingredients: [
                'Sayuran: kangkung, bayam, kol, kentang',
                'Tahu, tempe',
                'Bumbu kacang: kacang tanah, cabai, gula merah'
            ],
            steps: [
                'Rebus sayuran hingga matang.',
                'Goreng tahu dan tempe.',
                'Haluskan bumbu kacang.',
                'Campur semua bahan dengan bumbu.'
            ]
        },
        'Soto Ayam': {
            image: 'placeholder-soto-ayam.jpeg',
            description: 'Sup ayam dengan kuah kuning yang gurih, disajikan dengan nasi dan pelengkap.',
            ingredients: [
                '1 ekor ayam',
                'Bumbu: bawang merah, bawang putih, kunyit, jahe, serai',
                'Pelengkap: telur rebus, kol, seledri, bawang goreng'
            ],
            steps: [
                'Rebus ayam hingga empuk.',
                'Tumis bumbu halus hingga harum.',
                'Masukkan ke dalam kuah ayam.',
                'Sajikan dengan pelengkap.'
            ]
        },
        'Rawon': {
            image: 'rawon.jpeg',
            description: 'Sup daging sapi dengan kuah hitam dari kluwak yang kaya rasa.',
            ingredients: [
                '500 g daging sapi',
                '5 biji kluwak',
                'Bumbu: bawang merah, bawang putih, ketumbar, lengkuas, serai',
                'Pelengkap: toge, telur asin, sambal'
            ],
            steps: [
                'Rebus daging hingga empuk.',
                'Tumis bumbu dan kluwak.',
                'Masukkan ke kuah daging.',
                'Sajikan dengan pelengkap.'
            ]
        },
        'Ayam Panggang': {
            image: 'ayam-panggang.jpeg',
            description: 'Ayam panggang dengan bumbu rempah khas Kalimantan yang aromatik.',
            ingredients: [
                '1 ekor ayam',
                'Bumbu: bawang merah, bawang putih, cabai, ketumbar, kunyit, lengkuas',
                'Daun pisang untuk membungkus'
            ],
            steps: [
                'Lumuri ayam dengan bumbu.',
                'Bungkus dengan daun pisang.',
                'Panggang hingga matang.',
                'Sajikan panas.'
            ]
        },
        'Ayam Taliwang': {
            image: 'ayam-taliwang.jpeg',
            description: 'Ayam bakar khas Lombok dengan sambal yang pedas dan gurih.',
            ingredients: [
                '1 ekor ayam',
                'Sambal: cabai merah, bawang merah, bawang putih, terasi, gula merah',
                'Jeruk nipis'
            ],
            steps: [
                'Bakar ayam hingga setengah matang.',
                'Haluskan bahan sambal.',
                'Lumuri ayam dengan sambal.',
                'Bakar lagi hingga matang.'
            ]
        },
        'Ikan Kuah Kuning': {
            image: 'gulai-ikan.jpeg',
            description: 'Ikan segar dimasak dengan kuah kuning yang beraroma rempah.',
            ingredients: [
                '500 g ikan segar',
                'Bumbu: bawang merah, bawang putih, kunyit, jahe, serai, daun jeruk',
                'Tomat dan cabai'
            ],
            steps: [
                'Tumis bumbu hingga harum.',
                'Masukkan ikan dan air.',
                'Tambahkan tomat dan cabai.',
                'Masak hingga ikan matang.'
            ]
        },
        'Plecing Kangkung': {
            image: 'plecing-kangkung.jpeg',
            description: 'Sayur kangkung dengan sambal tomat khas Lombok yang pedas.',
            ingredients: [
                '1 ikat kangkung',
                'Sambal: cabai merah, bawang merah, bawang putih, tomat, terasi, gula merah',
                'Jeruk limau'
            ],
            steps: [
                'Rebus kangkung hingga layu.',
                'Haluskan bahan sambal.',
                'Campur kangkung dengan sambal.',
                'Peras jeruk limau di atasnya.'
            ]
        },
        'Sate Bulayak': {
            image: 'sate-bulayak.jpeg',
            description: 'Sate kambing khas Sumbawa dengan bumbu rempah.',
            ingredients: [
                '500 g daging kambing',
                'Bumbu: bawang merah, bawang putih, cabai, ketumbar, lengkuas, serai',
                'Kecap manis'
            ],
            steps: [
                'Potong daging, tusuk dengan bambu.',
                'Tumis bumbu hingga harum.',
                'Lumuri sate dengan bumbu.',
                'Bakar sate sambil dioles bumbu.'
            ]
        },
        'Nasi Balap Puyung': {
            image: 'nasi-balap-kuyung.jpeg',
            description: 'Nasi dengan lauk ayam dan sambal khas Puyung.',
            ingredients: [
                '2 piring nasi putih',
                'Ayam goreng atau bakar',
                'Sambal: cabai, bawang merah, terasi',
                'Sayur lalap'
            ],
            steps: [
                'Siapkan nasi hangat.',
                'Goreng atau bakar ayam.',
                'Buat sambal dengan menghaluskan bahan.',
                'Sajikan nasi dengan ayam, sambal, dan lalap.'
            ]
        },
        'Kolombi': {
            image: 'kolombi.jpeg',
            description: 'Ikan yang diasap khas Maluku dengan aroma rempah.',
            ingredients: [
                '500 g ikan segar (tuna atau cakalang)',
                'Bumbu: garam, merica, rempah-rempah',
                'Daun pisang untuk membungkus'
            ],
            steps: [
                'Lumuri ikan dengan bumbu.',
                'Bungkus dengan daun pisang.',
                'Asapkan ikan hingga matang.',
                'Sajikan hangat.'
            ]
        },
        'Sambal Colo-Colo': {
            image: 'sambal-colo-colo.jpeg',
            description: 'Sambal ikan dengan bumbu rempah khas Maluku.',
            ingredients: [
                '500 g ikan segar',
                'Sambal: cabai merah, bawang merah, bawang putih, tomat, daun kemangi',
                'Jeruk nipis'
            ],
            steps: [
                'Goreng ikan hingga matang.',
                'Haluskan bahan sambal.',
                'Campur ikan dengan sambal.',
                'Tambahkan perasan jeruk nipis.'
            ]
        },
        'Papeda': {
            image: 'papeda.jpeg',
            description: 'Bubur sagu khas Maluku yang disajikan dengan ikan.',
            ingredients: [
                '200 g sagu',
                'Air',
                'Ikan kuah kuning sebagai pelengkap'
            ],
            steps: [
                'Larutkan sagu dalam air panas.',
                'Aduk terus hingga mengental.',
                'Sajikan dengan ikan kuah kuning.'
            ]
        },
        'Martabak': {
            image: 'martabak.jpeg',
            description: 'Kue manis atau asin yang digoreng dengan berbagai topping.',
            ingredients: [
                'Adonan: tepung terigu, telur, susu, gula',
                'Topping manis: coklat, keju, kacang',
                'Topping asin: daging, sayur, telur'
            ],
            steps: [
                'Campur bahan adonan.',
                'Goreng adonan hingga setengah matang.',
                'Tambahkan topping.',
                'Lipat dan goreng hingga matang.'
            ]
        },
        'Nasi Liwet': {
            image: 'nasi-liwet.jpeg',
            description: 'Nasi gurih dengan santan dan rempah khas Solo.',
            ingredients: [
                '2 cup beras',
                '500 ml santan',
                'Bumbu: bawang merah, bawang putih, serai, daun salam',
                'Ayam atau ikan sebagai pelengkap'
            ],
            steps: [
                'Cuci beras, masukkan santan dan bumbu.',
                'Masak hingga nasi matang.',
                'Sajikan dengan ayam atau ikan.'
            ]
        },
        'Ayam Goreng': {
            image: 'ayam-goreng.jpeg',
            description: 'Ayam goreng renyah dengan bumbu kuning.',
            ingredients: [
                '1 ekor ayam',
                'Bumbu: bawang putih, ketumbar, kunyit, garam',
                'Minyak goreng'
            ],
            steps: [
                'Lumuri ayam dengan bumbu.',
                'Diamkan selama 30 menit.',
                'Goreng ayam hingga matang dan renyah.'
            ]
        },
        'Sate Madura': {
            image: 'sate-madura.jpeg',
            description: 'Sate daging dengan bumbu kacang khas Madura.',
            ingredients: [
                '500 g daging sapi',
                '200 g kacang tanah',
                'Bumbu: bawang putih, cabai, gula merah, kecap'
            ],
            steps: [
                'Potong daging, tusuk dengan bambu.',
                'Bakar sate hingga matang.',
                'Siram dengan bumbu kacang.'
            ]
        },
        'Ayam Pop': {
            image: 'ayam-pop.jpeg',
            description: 'Ayam goreng khas Padang dengan bumbu rempah yang gurih.',
            ingredients: [
                '1 ekor ayam',
                'Bumbu: bawang putih, jahe, lengkuas, kunyit',
                'Minyak goreng'
            ],
            steps: [
                'Rebus ayam dengan bumbu.',
                'Goreng ayam hingga matang.',
                'Sajikan dengan sambal.'
            ]
        },
        'Gulai Ikan': {
            image: 'gulai-ikan.jpeg',
            description: 'Ikan dimasak dengan kuah santan dan rempah khas Minang.',
            ingredients: [
                '500 g ikan',
                '500 ml santan',
                'Bumbu: bawang merah, bawang putih, cabai, kunyit, lengkuas'
            ],
            steps: [
                'Tumis bumbu hingga harum.',
                'Masukkan ikan dan santan.',
                'Masak hingga ikan matang.'
            ]
        },
        'Sate Padang': {
            image: 'sate-padang.jpeg',
            description: 'Sate daging dengan kuah kental bumbu padang.',
            ingredients: [
                '500 g daging sapi',
                'Bumbu: cabai, bawang merah, bawang putih, ketumbar',
                'Santan'
            ],
            steps: [
                'Potong daging, tusuk dengan bambu.',
                'Tumis bumbu, tambahkan santan.',
                'Lumuri sate dengan kuah.',
                'Bakar sate.'
            ]
        },
        'Babi Guling': {
            image: 'babi-guling.jpeg',
            description: 'Babi utuh yang dipanggang dengan bumbu khas Bali.',
            ingredients: [
                '1 ekor babi',
                'Bumbu: bawang merah, bawang putih, cabai, terasi, kunyit',
                'Daun pisang'
            ],
            steps: [
                'Lumuri babi dengan bumbu.',
                'Bungkus dengan daun pisang.',
                'Panggang hingga matang.'
            ]
        },
        'Sate Lilit': {
            image: 'sate-lilit.jpeg',
            description: 'Sate dari daging cincang yang dibalut batang serai.',
            ingredients: [
                '500 g daging ayam atau babi',
                'Batang serai',
                'Bumbu: bawang merah, bawang putih, cabai, terasi'
            ],
            steps: [
                'Cincang daging, campur dengan bumbu.',
                'Balut pada batang serai.',
                'Bakar hingga matang.'
            ]
        },
        'Nasi Campur': {
            image: 'nasi-campur.jpeg',
            description: 'Nasi dengan berbagai lauk khas Bali seperti ayam dan sayur.',
            ingredients: [
                'Nasi putih',
                'Ayam betutu, sate lilit, lawar',
                'Sambal matah'
            ],
            steps: [
                'Siapkan nasi hangat.',
                'Tata lauk di atas nasi.',
                'Sajikan dengan sambal.'
            ]
        },
        'Konro': {
            image: 'konro.jpeg',
            description: 'Sup iga sapi dengan kuah kental khas Makassar.',
            ingredients: [
                '1 kg iga sapi',
                'Bumbu: bawang merah, bawang putih, ketumbar, lengkuas',
                'Kacang tanah'
            ],
            steps: [
                'Rebus iga hingga empuk.',
                'Tumis bumbu, tambahkan kacang.',
                'Masukkan ke kuah iga.',
                'Masak hingga bumbu meresap.'
            ]
        },
        'Pallu Butung': {
            image: 'pallu butung.jpeg',
            description: 'Ikan tuna yang diasap dan dikeringkan khas Butung.',
            ingredients: [
                '1 sisir pisang kepok',
                'Santan',
                'Daun pandan',
                'Tepung Beras'
            ],
            steps: [
                'kukus pisang',
                'campur santan dengan tepung beras.',
                'Didihkan gula pasir lalu campurkan dengan santan.',
                'sajikan pisang kedalam mangkuk lalu tungkan fla santan diatas pisang. '
            ]
        },
        'Kaputu': {
            image: 'kaputu.jpeg',
            description: 'Kue tradisional dari tepung sagu khas Manado.',
            ingredients: [
                'Tepung sagu',
                'Gula, santan',
                'Kelapa parut'
            ],
            steps: [
                'Campur tepung sagu dengan gula dan santan.',
                'Kukus hingga matang.',
                'Sajikan dengan kelapa parut.'
            ]
        },
        'Soto Banjar': {
            image: 'soto-banjar.jpeg',
            description: 'Soto ayam khas Banjar dengan kuah kuning dan rempah.',
            ingredients: [
                '1 ekor ayam',
                'Bumbu: bawang merah, bawang putih, kunyit, jahe',
                'Pelengkap: telur, kentang, seledri'
            ],
            steps: [
                'Rebus ayam dengan bumbu.',
                'Angkat ayam, goreng.',
                'Sajikan dengan kuah dan pelengkap.'
            ]
        },
        'Ketupat Kandangan': {
            image: 'ketupat-kandang.jpeg',
            description: 'Ketupat dengan kuah santan dan daging khas Kandangan.',
            ingredients: [
                'Ketupat',
                'Daging sapi',
                'Santan, bumbu rempah'
            ],
            steps: [
                'Rebus daging dengan bumbu.',
                'Tambahkan santan.',
                'Sajikan dengan ketupat.'
            ]
        },
        'Ikan Bakar': {
            image: 'ikan-bakar.jpeg',
            description: 'Ikan segar yang dibakar dengan bumbu khas Kalimantan.',
            ingredients: [
                '500 g ikan segar',
                'Bumbu: bawang merah, bawang putih, cabai, kunyit',
                'Jeruk nipis'
            ],
            steps: [
                'Lumuri ikan dengan bumbu dan jeruk nipis.',
                'Diamkan 15 menit.',
                'Bakar ikan hingga matang.'
            ]
        }
    };

    // Pilih semua tombol dengan kelas 'favorite-btn'
    const favButtons = document.querySelectorAll('.favorite-btn');

    // Iterasi (loop) melalui setiap tombol
    favButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation(); // Mencegah event bubbling ke card
            // Mengubah status visual tombol (menambah/menghapus kelas 'active')
            button.classList.toggle('active');

            // Mengubah teks tombol berdasarkan apakah ia aktif atau tidak
            if (button.classList.contains('active')) {
                button.textContent = 'Disukai!';
            } else {
                button.textContent = 'Suka';
            }
        });
    });

    // Pilih semua kartu resep
    const recipeCards = document.querySelectorAll('.recipe-card');

    // Iterasi melalui setiap kartu resep
    recipeCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').textContent;
            const recipe = recipes[title];

            if (recipe) {
                // Isi modal dengan data resep
                document.getElementById('modal-title').textContent = title;
                document.getElementById('modal-image').src = recipe.image;
                document.getElementById('modal-description').textContent = recipe.description;

                // Kosongkan list sebelumnya
                const ingredientsList = document.getElementById('modal-ingredients');
                ingredientsList.innerHTML = '';
                recipe.ingredients.forEach(ingredient => {
                    const li = document.createElement('li');
                    li.textContent = ingredient;
                    ingredientsList.appendChild(li);
                });

                const stepsList = document.getElementById('modal-steps');
                stepsList.innerHTML = '';
                recipe.steps.forEach(step => {
                    const li = document.createElement('li');
                    li.textContent = step;
                    stepsList.appendChild(li);
                });

                // Tampilkan modal
                document.getElementById('recipe-modal').style.display = 'block';
            }
        });
    });

    // Tutup modal ketika klik tombol close
    document.querySelector('.close').addEventListener('click', () => {
        document.getElementById('recipe-modal').style.display = 'none';
    });

    // Tutup modal ketika klik di luar modal
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('recipe-modal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});
