 // Kode di dalam sini baru dijalankan setelah semua elemen HTML selesai dimuat. Jadi aman buat akses elemen
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Variabel display fungsinya ngambil elemen layar kalkulator supaya bisa diubah lewat JavaScript
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Variabel ini nyimpen link gambar status yang bakal ditampilin (normal, sukses, error)
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Berhasil!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Coba Lagi!';

            /**
              * Function ini buat ganti gambar status kalkulator.
              * Kalau sukses → gambar hijau, kalau error → merah, kalau normal → balik ke default
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Jelaskan Kodingan ini apa 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
             * Function ini buat nge-reset layar kalkulator
             * Bener-bener ngapus semua angka dan ngebalikin status gambar ke normal
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              * Function ini buat hapus satu karakter terakhir di layar kalkulator
              * Kayak tombol backspace.
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              * Function ini buat nambahin angka atau operator ke layar.
              * Dipanggil tiap kali tombol angka/operasi ditekan. 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              * Function ini yang ngerjain perhitungan.
              * Kalau layar kosong → dikasih warning error.
              * Kalau ada isi → dihitung pakai eval().
             */
            function calculateResult() {
                //  Jelaskan Kodingan ini apa 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Jelaskan Kodingan ini apa 
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Jelaskan Kodingan ini apa 
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Jelaskan Kodingan ini apa 
                    ); 
                    
                    //  Jelaskan Kodingan ini apa 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Jelaskan Kodingan ini apa 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Jelaskan Kodingan ini apa 
                    setTimeout(clearDisplay, 1500);
                }
            }


            // Event klik buat semua tombol kalkulator
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    // Kondisi ini ngecek tombol apa yang ditekan
                    switch(value) {
                        case 'C':
                            // Kalau tombol C ditekan → bersihin layar
                            clearDisplay();
                            break;
                        case 'DEL':
                            // Kalau tombol DEL ditekan → hapus satu karakter
                            deleteLastChar();
                            break;
                        case '=':
                            // Kalau tombol = ditekan → hitung hasilnya
                            calculateResult();
                            break;
                        default:
                            // Kalau sebelumnya status gambarnya sukses/error, layar dibersihin dulu
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            // Tambahkan angka/operator ke layar
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            // Event ini biar kalkulator bisa dipake lewat keyboard
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                // Ini buat input angka dan operator
                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                
                // Tekan Enter atau tanda "=" → langsung hitung hasil
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                
                // Tekan Backspace → hapus satu karakter
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                
                // Tekan ESC atau huruf C → clear layar
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });