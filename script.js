// ==================== STATE MANAGEMENT ====================

let currentStep = 1;
let tempFormData = {
    pemilik: {},
    hewan: {},
    kunjungan: {},
    administrasi: {}
};
let allData = [];
let editingDataIndex = undefined;

// ==================== LOGIN MANAGEMENT ====================

const DEFAULT_CREDENTIALS = {
    nama: 'admin',
    password: '123456'
};

function handleLogin(e) {
    e.preventDefault();
    
    const nama = document.getElementById('loginNama')?.value.trim() || '';
    const password = document.getElementById('loginPassword')?.value.trim() || '';
    
    if (!nama || !password) {
        showNotification('Nama dan password harus diisi', 'error');
        return;
    }
    
    if (nama === DEFAULT_CREDENTIALS.nama && password === DEFAULT_CREDENTIALS.password) {
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('currentUser', nama);
        showNotification('Login berhasil!', 'success');
        setTimeout(() => {
            showMainApp();
        }, 1000);
    } else {
        showNotification('Nama atau password salah', 'error');
        document.getElementById('loginPassword').value = '';
    }
}

function logout() {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('currentUser');
    showLoginPage();
    showNotification('Logout berhasil', 'success');
}

function fillSampleData() {
    // Isi dengan data contoh
    tempFormData = {
        pemilik: {
            namaPemilik: 'Budi Santoso',
            noHp: '081234567890',
            alamat: 'Jl. Merdeka No. 123, Jakarta',
            email: 'budi@email.com',
            klien: 'Baru'
        },
        hewan: {
            namaHewan: 'Fluffy',
            jenisHewan: 'Kucing',
            ras: 'Persia',
            jenisKelamin: 'Betina',
            statusReproduksi: 'Steril',
            umur: '24',
            warna: 'Orange tabby',
            beratBadan: '4.5',
            riwayatVaksin: 'Ya'
        },
        kunjungan: {
            tanggalKunjungan: '2025-12-04',
            jamKedatangan: '14:30',
            nomorAntrian: '5',
            dokterPj: 'Dr. Andi',
            kamarKonsultasi: 'Ruang A',
            alasanKunjungan: ['Kontrol vaksin', 'Pemeriksaan umum / check-up']
        },
        administrasi: {
            estimasiBiaya: '500000',
            diagnosisKlinis: 'Kucing sehat, perlu vaksinasi rutin',
            obatTindakan: 'Vaksin FVRCP + pemeriksaan rutin',
            riwayatKunjungan: 'Kunjungan pertama'
        }
    };
    
    currentStep = 1;
    loadFormData();
    updateStepIndicator();
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelector('.form-step[data-step="1"]').classList.add('active');
    window.scrollTo(0, 0);
    showNotification('Contoh data berhasil dimuat', 'success');
}

function showLoginPage() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('formPage').classList.remove('active');
    document.getElementById('dataPage').classList.remove('active');
    document.querySelector('.navbar').style.display = 'none';
    document.body.style.paddingTop = '0';
    document.getElementById('loginForm').reset();
}

function showMainApp() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('formPage').classList.add('active');
    document.querySelector('.navbar').style.display = 'flex';
    document.body.style.paddingTop = '70px';
    loadAllData();
    attachFormEventListeners();
    updateStepIndicator();
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    // Setup login form listener
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Setup doctor form listener
    const doctorForm = document.getElementById('doctorForm');
    if (doctorForm) {
        doctorForm.addEventListener('submit', handleAddDoctor);
    }
    
    // Setup jam kedatangan listener to filter doctors by shift
    const jamKedatangan = document.getElementById('jamKedatangan');
    if (jamKedatangan) {
        jamKedatangan.addEventListener('change', function() {
            populateDoctorSelectOptions(true);
        });
    }
    
    // Modal event listeners
    const modal = document.getElementById('detailModal');
    const closeBtn = document.querySelector('.modal-close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeDetailModal);
    }

    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeDetailModal();
            }
        });
    }
});

// ==================== DATA MANAGEMENT ====================

function loadAllData() {
    const stored = localStorage.getItem('animalClinicData');
    allData = stored ? JSON.parse(stored) : [];
}

function saveAllData() {
    localStorage.setItem('animalClinicData', JSON.stringify(allData));
}

function saveCurrentStepData() {
    const step = currentStep;
    const stepData = {};

    if (step === 1) {
        stepData.namaPemilik = document.getElementById('namaPemilik')?.value || '';
        stepData.noHp = document.getElementById('noHp')?.value || '';
        stepData.alamat = document.getElementById('alamat')?.value || '';
        stepData.email = document.getElementById('email')?.value || '';
        stepData.klien = document.querySelector('input[name="klien"]:checked')?.value || '';
        tempFormData.pemilik = stepData;
    } else if (step === 2) {
        stepData.namaHewan = document.getElementById('namaHewan')?.value || '';
        stepData.jenisHewan = document.getElementById('jenisHewan')?.value || '';
        stepData.ras = document.getElementById('ras')?.value || '';
        stepData.jenisKelamin = document.querySelector('input[name="jenisKelamin"]:checked')?.value || '';
        stepData.statusReproduksi = document.getElementById('statusReproduksi')?.value || '';
        stepData.umur = document.getElementById('umur')?.value || '';
        stepData.warna = document.getElementById('warna')?.value || '';
        stepData.beratBadan = document.getElementById('beratBadan')?.value || '';
        stepData.riwayatVaksin = document.querySelector('input[name="riwayatVaksin"]:checked')?.value || '';
        tempFormData.hewan = stepData;
    } else if (step === 3) {
        stepData.tanggalKunjungan = document.getElementById('tanggalKunjungan')?.value || '';
        stepData.jamKedatangan = document.getElementById('jamKedatangan')?.value || '';
        stepData.nomorAntrian = document.getElementById('nomorAntrian')?.value || '';
        stepData.dokterPj = document.getElementById('dokterPj')?.value || '';
        stepData.kamarKonsultasi = document.getElementById('kamarKonsultasi')?.value || '';
        
        const checkedReasons = [];
        document.querySelectorAll('input[name="alasanKunjungan"]:checked').forEach(checkbox => {
            let reason = checkbox.value;
            if (reason === 'Lainnya') {
                const lainnyaText = document.getElementById('alasanLainnya')?.value || '';
                reason = lainnyaText ? `Lainnya: ${lainnyaText}` : 'Lainnya';
            }
            checkedReasons.push(reason);
        });
        stepData.alasanKunjungan = checkedReasons;
        tempFormData.kunjungan = stepData;
    } else if (step === 4) {
        stepData.estimasiBiaya = document.getElementById('estimasiBiaya')?.value || '';
        stepData.diagnosisKlinis = document.getElementById('diagnosisKlinis')?.value || '';
        stepData.obatTindakan = document.getElementById('obatTindakan')?.value || '';
        stepData.riwayatKunjungan = document.getElementById('riwayatKunjungan')?.value || '';
        tempFormData.administrasi = stepData;
    }
}

function loadFormData() {
    clearAllErrors();
    
    // Load Step 1 - Data Pemilik
    const pemilikFields = ['namaPemilik', 'noHp', 'alamat', 'email'];
    pemilikFields.forEach(field => {
        const el = document.getElementById(field);
        if (el) el.value = tempFormData.pemilik[field] || '';
    });
    if (tempFormData.pemilik.klien) {
        const radio = document.querySelector(`input[name="klien"][value="${tempFormData.pemilik.klien}"]`);
        if (radio) radio.checked = true;
    }

    // Load Step 2 - Data Hewan
    const hewanFields = ['namaHewan', 'jenisHewan', 'ras', 'statusReproduksi', 'umur', 'warna', 'beratBadan'];
    hewanFields.forEach(field => {
        const el = document.getElementById(field);
        if (el) el.value = tempFormData.hewan[field] || '';
    });
    
    if (tempFormData.hewan.jenisKelamin) {
        const radio = document.querySelector(`input[name="jenisKelamin"][value="${tempFormData.hewan.jenisKelamin}"]`);
        if (radio) radio.checked = true;
    }
    if (tempFormData.hewan.riwayatVaksin) {
        const radio = document.querySelector(`input[name="riwayatVaksin"][value="${tempFormData.hewan.riwayatVaksin}"]`);
        if (radio) radio.checked = true;
    }

    // Load Step 3 - Informasi Kunjungan
    const kunjunganFields = ['tanggalKunjungan', 'jamKedatangan', 'nomorAntrian', 'dokterPj', 'kamarKonsultasi'];
    kunjunganFields.forEach(field => {
        const el = document.getElementById(field);
        if (el) el.value = tempFormData.kunjungan[field] || '';
    });
    
    if (tempFormData.kunjungan.alasanKunjungan && tempFormData.kunjungan.alasanKunjungan.length > 0) {
        tempFormData.kunjungan.alasanKunjungan.forEach(reason => {
            // Handle alasan yang dimulai dengan "Lainnya: "
            if (reason.startsWith('Lainnya: ')) {
                const lainnyaText = reason.substring(9); // Remove "Lainnya: " prefix
                const checkbox = document.querySelector(`input[name="alasanKunjungan"][value="Lainnya"]`);
                if (checkbox) checkbox.checked = true;
                const lainnyaInput = document.getElementById('alasanLainnya');
                if (lainnyaInput) lainnyaInput.value = lainnyaText;
                const lainnyaContainer = document.getElementById('lainnyaContainer');
                if (lainnyaContainer) lainnyaContainer.style.display = 'block';
            } else {
                const checkbox = document.querySelector(`input[name="alasanKunjungan"][value="${reason}"]`);
                if (checkbox) checkbox.checked = true;
            }
        });
    }

    // Load Step 4 - Informasi Administrasi
    const administrasiFields = ['estimasiBiaya', 'diagnosisKlinis', 'obatTindakan', 'riwayatKunjungan'];
    administrasiFields.forEach(field => {
        const el = document.getElementById(field);
        if (el) el.value = tempFormData.administrasi[field] || '';
    });
}

// ==================== FORM NAVIGATION ====================

function goToStep(step) {
    // Allow going backward anytime
    if (step < currentStep) {
        saveCurrentStepData();
        currentStep = step;
        loadFormData();
        updateStepIndicator();
        document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
        document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
        window.scrollTo(0, 0);
        return;
    }

    // For going forward, validate current step
    if (step > currentStep) {
        if (!validateStep(currentStep)) {
            showNotification(`Step ${currentStep} belum lengkap! Isi semua field yang wajib.`, 'error');
            return;
        }
    }
    
    saveCurrentStepData();
    currentStep = step;
    loadFormData();
    updateStepIndicator();
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
    window.scrollTo(0, 0);
}

function nextStep() {
    if (validateStep(currentStep)) {
        saveCurrentStepData();
        currentStep++;
        loadFormData();
        updateStepIndicator();
        document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        window.scrollTo(0, 0);
    }
}

function prevStep() {
    if (currentStep > 1) {
        saveCurrentStepData();
        currentStep--;
        loadFormData();
        updateStepIndicator();
        document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        window.scrollTo(0, 0);
    }
}

function updateStepIndicator() {
    document.querySelectorAll('.step').forEach((step, index) => {
        const stepNum = index + 1;
        step.classList.remove('active', 'completed');
        if (stepNum === currentStep) {
            step.classList.add('active');
        } else if (stepNum < currentStep || isStepComplete(stepNum)) {
            step.classList.add('completed');
        }
    });

    // Update button visibility
    const btnPrev = document.querySelector('.btn-prev');
    const btnNext = document.querySelector('.btn-next');
    const btnSimpan = document.querySelector('.btn-simpan');

    // Hide all buttons first
    btnPrev.classList.remove('show');
    btnNext.classList.remove('show');
    btnSimpan.classList.remove('show');

    // Show appropriate buttons based on current step
    if (currentStep === 1) {
        btnNext.classList.add('show');
    } else if (currentStep === 2 || currentStep === 3) {
        btnPrev.classList.add('show');
        btnNext.classList.add('show');
    } else if (currentStep === 4) {
        btnPrev.classList.add('show');
        btnSimpan.classList.add('show');
    }
}

// ==================== VALIDATION ====================

function validateStep(step) {
    clearAllErrors();
    let isValid = true;

    if (step === 1) {
        if (!isFieldValid('namaPemilik')) isValid = false;
        if (!isFieldValid('noHp')) isValid = false;
        if (!isFieldValid('alamat')) isValid = false;
        if (!isFieldValid('email')) isValid = false;
        if (!isFieldValid('klien')) isValid = false;
    } else if (step === 2) {
        if (!isFieldValid('namaHewan')) isValid = false;
        if (!isFieldValid('jenisHewan')) isValid = false;
        if (!isFieldValid('ras')) isValid = false;
        if (!isFieldValid('jenisKelamin')) isValid = false;
        if (!isFieldValid('statusReproduksi')) isValid = false;
        if (!isFieldValid('umur')) isValid = false;
        if (!isFieldValid('warna')) isValid = false;
        if (!isFieldValid('beratBadan')) isValid = false;
        if (!isFieldValid('riwayatVaksin')) isValid = false;
    } else if (step === 3) {
        if (!isFieldValid('tanggalKunjungan')) isValid = false;
        if (!isFieldValid('jamKedatangan')) isValid = false;
        if (!isFieldValid('nomorAntrian')) isValid = false;
        if (!isFieldValid('dokterPj')) isValid = false;
        if (!isFieldValid('kamarKonsultasi')) isValid = false;
        if (!isFieldValid('alasanKunjungan')) isValid = false;
    } else if (step === 4) {
        if (!isFieldValid('diagnosisKlinis')) isValid = false;
        if (!isFieldValid('obatTindakan')) isValid = false;
        if (!isFieldValid('riwayatKunjungan')) isValid = false;
        // estimasiBiaya adalah opsional
    }

    return isValid;
}

function isFieldValid(fieldName) {
    const element = document.getElementById(fieldName);
    if (!element) {
        const radioGroup = document.querySelectorAll(`input[name="${fieldName}"]`);
        if (radioGroup.length > 0) {
            const isChecked = Array.from(radioGroup).some(r => r.checked);
            if (!isChecked) {
                showErrorForField(fieldName, 'empty');
                return false;
            }
            return true;
        }
        return true;
    }

    if (element.type === 'checkbox') {
        const checkboxGroup = document.querySelectorAll(`input[name="${fieldName}"]:checked`);
        if (checkboxGroup.length === 0) {
            showErrorForField(fieldName, 'empty');
            return false;
        }
        return true;
    }

    const value = element.value.trim();
    if (!value) {
        showErrorForField(fieldName, 'empty');
        return false;
    }

    // Validasi email
    if (fieldName === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showErrorForField(fieldName, 'invalid');
            return false;
        }
    }

    // Validasi nomor HP (digit saja)
    if (fieldName === 'noHp') {
        if (!/^\d+$/.test(value)) {
            showErrorForField(fieldName, 'format');
            return false;
        }
    }

    // Validasi umur (digit saja)
    if (fieldName === 'umur') {
        if (!/^\d+$/.test(value)) {
            showErrorForField(fieldName, 'format');
            return false;
        }
    }

    // Validasi berat badan (digit saja)
    if (fieldName === 'beratBadan') {
        if (!/^\d+(\.\d+)?$/.test(value)) {
            showErrorForField(fieldName, 'format');
            return false;
        }
    }

    // Validasi nomor antrian (digit saja)
    if (fieldName === 'nomorAntrian') {
        if (!/^\d+$/.test(value)) {
            showErrorForField(fieldName, 'format');
            return false;
        }
    }

    // Validasi estimasi biaya (digit saja, opsional)
    if (fieldName === 'estimasiBiaya' && value) {
        if (!/^\d+$/.test(value)) {
            showErrorForField(fieldName, 'format');
            return false;
        }
    }

    return true;
}

function showErrorForField(fieldName, errorType = 'empty') {
    const errorEl = document.querySelector(`.error-message[data-field="${fieldName}"]`);
    if (errorEl) {
        let errorMsg = 'Field harus diisi';

        // Pesan untuk error type 'empty' (field kosong)
        if (errorType === 'empty') {
            if (fieldName === 'namaPemilik') errorMsg = 'Nama Pemilik harus diisi';
            else if (fieldName === 'noHp') errorMsg = 'No HP harus diisi';
            else if (fieldName === 'alamat') errorMsg = 'Alamat harus diisi';
            else if (fieldName === 'email') errorMsg = 'Email harus diisi';
            else if (fieldName === 'klien') errorMsg = 'Status Klien harus dipilih';
            else if (fieldName === 'namaHewan') errorMsg = 'Nama Hewan harus diisi';
            else if (fieldName === 'jenisHewan') errorMsg = 'Jenis Hewan harus dipilih';
            else if (fieldName === 'ras') errorMsg = 'Ras harus diisi';
            else if (fieldName === 'jenisKelamin') errorMsg = 'Jenis Kelamin harus dipilih';
            else if (fieldName === 'statusReproduksi') errorMsg = 'Status Reproduksi harus dipilih';
            else if (fieldName === 'umur') errorMsg = 'Umur harus diisi';
            else if (fieldName === 'warna') errorMsg = 'Warna/Ciri Khusus harus diisi';
            else if (fieldName === 'beratBadan') errorMsg = 'Berat Badan harus diisi';
            else if (fieldName === 'riwayatVaksin') errorMsg = 'Riwayat Vaksinasi harus dipilih';
            else if (fieldName === 'tanggalKunjungan') errorMsg = 'Tanggal Kunjungan harus diisi';
            else if (fieldName === 'jamKedatangan') errorMsg = 'Jam Kedatangan harus diisi';
            else if (fieldName === 'nomorAntrian') errorMsg = 'Nomor Antrian harus diisi';
            else if (fieldName === 'dokterPj') errorMsg = 'Dokter PJ harus diisi';
            else if (fieldName === 'kamarKonsultasi') errorMsg = 'Kamar/Ruang Konsultasi harus diisi';
            else if (fieldName === 'alasanKunjungan') errorMsg = 'Alasan Kunjungan harus dipilih minimal 1';
            else if (fieldName === 'diagnosisKlinis') errorMsg = 'Diagnosa Klinis harus diisi';
            else if (fieldName === 'obatTindakan') errorMsg = 'Obat/Tindakan Medis harus diisi';
            else if (fieldName === 'riwayatKunjungan') errorMsg = 'Riwayat Kunjungan harus diisi';
        }
        // Pesan untuk error type 'format' (format tidak sesuai)
        else if (errorType === 'format') {
            if (fieldName === 'noHp') errorMsg = 'No HP harus diisi (digit saja)';
            else if (fieldName === 'umur') errorMsg = 'Umur harus diisi (digit saja)';
            else if (fieldName === 'beratBadan') errorMsg = 'Berat Badan harus diisi (angka desimal)';
            else if (fieldName === 'nomorAntrian') errorMsg = 'Nomor Antrian harus diisi (digit saja)';
            else if (fieldName === 'estimasiBiaya') errorMsg = 'Estimasi Biaya harus berupa angka';
        }
        // Pesan untuk error type 'invalid' (format tidak valid)
        else if (errorType === 'invalid') {
            if (fieldName === 'email') errorMsg = 'Email tidak valid';
        }

        errorEl.textContent = errorMsg;
        errorEl.classList.add('show');
    }
    
    const inputEl = document.getElementById(fieldName);
    if (inputEl) {
        inputEl.classList.add('error');
    }
}

function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.classList.remove('show'));
    document.querySelectorAll('input, textarea').forEach(el => el.classList.remove('error'));
}

function isStepComplete(step) {
    // For step 1
    if (step === 1) {
        const nama = document.getElementById('namaPemilik')?.value.trim() || '';
        const hp = document.getElementById('noHp')?.value.trim() || '';
        const alamat = document.getElementById('alamat')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const klien = document.querySelector('input[name="klien"]:checked')?.value || '';
        return nama && hp && alamat && email && klien;
    }
    // For step 2
    else if (step === 2) {
        const nama = document.getElementById('namaHewan')?.value.trim() || '';
        const jenis = document.getElementById('jenisHewan')?.value.trim() || '';
        const ras = document.getElementById('ras')?.value.trim() || '';
        const jkelamin = document.querySelector('input[name="jenisKelamin"]:checked')?.value || '';
        const status = document.querySelector('input[name="statusReproduksi"]:checked')?.value || '';
        const umur = document.getElementById('umur')?.value.trim() || '';
        const warna = document.getElementById('warna')?.value.trim() || '';
        const berat = document.getElementById('beratBadan')?.value.trim() || '';
        const vaksin = document.querySelector('input[name="riwayatVaksin"]:checked')?.value || '';
        return nama && jenis && ras && jkelamin && status && umur && warna && berat && vaksin;
    }
    // For step 3
    else if (step === 3) {
        const tgl = document.getElementById('tanggalKunjungan')?.value.trim() || '';
        const jam = document.getElementById('jamKedatangan')?.value.trim() || '';
        const antrian = document.getElementById('nomorAntrian')?.value.trim() || '';
        const dokter = document.getElementById('dokterPj')?.value.trim() || '';
        const kamar = document.getElementById('kamarKonsultasi')?.value.trim() || '';
        const alasan = document.querySelectorAll('input[name="alasanKunjungan"]:checked');
        return tgl && jam && antrian && dokter && kamar && alasan.length > 0;
    }
    // For step 4
    else if (step === 4) {
        const diagnosis = document.getElementById('diagnosisKlinis')?.value.trim() || '';
        const obat = document.getElementById('obatTindakan')?.value.trim() || '';
        const riwayat = document.getElementById('riwayatKunjungan')?.value.trim() || '';
        return diagnosis && obat && riwayat;
    }
    return false;
}

// ==================== FORM EVENTS ====================

function attachFormEventListeners() {
    const form = document.getElementById('animalForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    // Auto-save on input
    document.querySelectorAll('input, textarea, select').forEach(field => {
        field.addEventListener('change', function() {
            saveCurrentStepData();
        });
        field.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                this.classList.remove('error');
                const errorEl = document.querySelector(`.error-message[data-field="${this.id}"]`);
                if (errorEl) errorEl.classList.remove('show');
            }
        });
    });

    // Event listener untuk checkbox "Lainnya"
    const lainnyaCheckbox = document.querySelector('input[name="alasanKunjungan"][value="Lainnya"]');
    if (lainnyaCheckbox) {
        lainnyaCheckbox.addEventListener('change', function() {
            const lainnyaContainer = document.getElementById('lainnyaContainer');
            if (this.checked) {
                lainnyaContainer.style.display = 'block';
            } else {
                lainnyaContainer.style.display = 'none';
                document.getElementById('alasanLainnya').value = '';
            }
        });
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Validate current step
    if (!validateStep(currentStep)) {
        showNotification('Mohon isi semua field yang wajib diisi', 'error');
        return;
    }

    // Validate all 4 steps before submission
    for (let step = 1; step <= 4; step++) {
        if (!isStepComplete(step)) {
            showNotification(`Step ${step} belum lengkap! Mohon isi semua field yang wajib.`, 'error');
            return;
        }
    }

    saveCurrentStepData();

    if (editingDataIndex !== undefined) {
        // Update existing
        allData[editingDataIndex] = {
            pemilik: tempFormData.pemilik,
            hewan: tempFormData.hewan,
            kunjungan: tempFormData.kunjungan,
            administrasi: tempFormData.administrasi,
            timestamp: allData[editingDataIndex].timestamp
        };
    } else {
        // Add new
        allData.push({
            pemilik: tempFormData.pemilik,
            hewan: tempFormData.hewan,
            kunjungan: tempFormData.kunjungan,
            administrasi: tempFormData.administrasi,
            timestamp: new Date().toLocaleString('id-ID')
        });
    }

    saveAllData();
    showNotification('Data berhasil ditambahkan!', 'success');
    resetForm();

    setTimeout(() => {
        goToDataPage();
    }, 1500);
}

function resetForm() {
    document.getElementById('animalForm').reset();
    tempFormData = {
        pemilik: {},
        hewan: {},
        kunjungan: {},
        administrasi: {}
    };
    editingDataIndex = undefined;
    currentStep = 1;
    loadFormData();
    updateStepIndicator();
    // Ensure Step 1 is displayed
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelector('.form-step[data-step="1"]').classList.add('active');
}

// ==================== DATA PAGE ====================

// ==================== DOCTOR SCHEDULE MANAGEMENT ====================

let allDoctors = [];

function loadAllDoctors() {
    const saved = localStorage.getItem('allDoctors');
    if (saved) {
        allDoctors = JSON.parse(saved);
    } else {
        allDoctors = [];
    }
}

function saveAllDoctors() {
    localStorage.setItem('allDoctors', JSON.stringify(allDoctors));
}

function goToDoctorPage() {
    loadAllDoctors();
    displayDoctorList();
    updateDoctorCount();
    document.getElementById('formPage').classList.remove('active');
    document.getElementById('dataPage').classList.remove('active');
    document.getElementById('doctorPage').classList.add('active');
    window.scrollTo(0, 0);
}

function goToFormPageFromDoctor() {
    resetForm();
    document.getElementById('doctorPage').classList.remove('active');
    document.getElementById('formPage').classList.add('active');
    window.scrollTo(0, 0);
}

function handleAddDoctor(e) {
    e.preventDefault();
    
    const namaDokter = document.getElementById('namaDokter')?.value.trim() || '';
    const shiftDokter = document.getElementById('shiftDokter')?.value.trim() || '';
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(msg => msg.classList.remove('show'));
    
    let hasError = false;
    
    if (!namaDokter) {
        showFieldError('namaDokter', 'Nama Dokter harus diisi');
        hasError = true;
    }
    
    if (!shiftDokter) {
        showFieldError('shiftDokter', 'Shift Jadwal harus dipilih');
        hasError = true;
    }
    
    if (hasError) {
        showNotification('Mohon lengkapi semua field yang diperlukan', 'error');
        return;
    }
    
    // Create doctor object
    const newDoctor = {
        id: Date.now(),
        namaDokter: namaDokter,
        shiftDokter: shiftDokter,
        createdAt: new Date().toLocaleString('id-ID')
    };
    
    // Add to array and save
    allDoctors.push(newDoctor);
    saveAllDoctors();
    
    // Reset form and update display
    document.getElementById('doctorForm').reset();
    displayDoctorList();
    updateDoctorCount();
    showNotification(`Dokter ${namaDokter} berhasil ditambahkan!`, 'success');
}

function displayDoctorList() {
    const container = document.getElementById('doctorList');
    
    if (allDoctors.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">👨‍⚕️</div>
                <p class="empty-state-text">Belum ada dokter yang terdaftar</p>
            </div>
        `;
        return;
    }
    
    // Group doctors by shift
    const doctorsByShift = {
        '10-14': [],
        '14-18': [],
        '18-22': []
    };
    
    allDoctors.forEach(doctor => {
        if (doctorsByShift[doctor.shiftDokter]) {
            doctorsByShift[doctor.shiftDokter].push(doctor);
        }
    });
    
    const shiftLabels = {
        '10-14': '10:00 - 14:00',
        '14-18': '14:00 - 18:00',
        '18-22': '18:00 - 22:00'
    };
    
    let html = '';
    
    Object.keys(shiftLabels).forEach(shift => {
        const doctors = doctorsByShift[shift];
        if (doctors.length > 0) {
            html += `
                <div class="shift-section">
                    <h3 class="shift-title">Shift ${shiftLabels[shift]}</h3>
                    <div class="doctor-items">
            `;
            
            doctors.forEach(doctor => {
                html += `
                    <div class="doctor-item">
                        <div class="doctor-info">
                            <h4>${doctor.namaDokter}</h4>
                            <p>${shiftLabels[shift]}</p>
                        </div>
                        <div class="doctor-actions">
                            <button class="btn-delete-doctor" onclick="deleteDoctor(${doctor.id})" title="Hapus">🗑️</button>
                        </div>
                    </div>
                `;
            });
            
            html += `
                    </div>
                </div>
            `;
        }
    });
    
    container.innerHTML = html;
}

function deleteDoctor(doctorId) {
    if (confirm('Yakin ingin menghapus dokter ini?')) {
        allDoctors = allDoctors.filter(doc => doc.id !== doctorId);
        saveAllDoctors();
        displayDoctorList();
        updateDoctorCount();
        showNotification('Dokter berhasil dihapus!', 'success');
    }
}

function updateDoctorCount() {
    const countElement = document.getElementById('totalDoctorCount');
    if (countElement) {
        countElement.textContent = allDoctors.length;
    }
}

function getShiftFromTime(timeString) {
    if (!timeString) return null;
    
    const [hours] = timeString.split(':');
    const hour = parseInt(hours);
    
    if (hour >= 10 && hour < 14) {
        return '10-14';
    } else if (hour >= 14 && hour < 18) {
        return '14-18';
    } else if (hour >= 18 && hour < 22) {
        return '18-22';
    }
    
    return null;
}

function populateDoctorSelectOptions(filterByTime = false) {
    const dokterSelect = document.getElementById('dokterPj');
    if (!dokterSelect) return;
    
    loadAllDoctors();
    
    let selectedShift = null;
    
    // If filtering by time, get the shift from jam kedatangan
    if (filterByTime) {
        const jamKedatangan = document.getElementById('jamKedatangan')?.value;
        if (jamKedatangan) {
            selectedShift = getShiftFromTime(jamKedatangan);
        }
    }
    
    // Create options grouped by shift
    let html = '<option value="">-- Pilih Dokter --</option>';
    
    const shiftLabels = {
        '10-14': '10:00 - 14:00',
        '14-18': '14:00 - 18:00',
        '18-22': '18:00 - 22:00'
    };
    
    // If a specific shift is selected, only show doctors for that shift
    if (selectedShift) {
        const doctorsInShift = allDoctors.filter(doc => doc.shiftDokter === selectedShift);
        if (doctorsInShift.length > 0) {
            html += `<optgroup label="Shift ${shiftLabels[selectedShift]}">`;
            doctorsInShift.forEach(doctor => {
                html += `<option value="${doctor.namaDokter}">${doctor.namaDokter}</option>`;
            });
            html += `</optgroup>`;
        } else {
            html = '<option value="">-- Tidak ada dokter untuk shift ini --</option>';
        }
    } else {
        // Show all doctors grouped by shift
        Object.keys(shiftLabels).forEach(shift => {
            const doctorsInShift = allDoctors.filter(doc => doc.shiftDokter === shift);
            if (doctorsInShift.length > 0) {
                html += `<optgroup label="Shift ${shiftLabels[shift]}">`;
                doctorsInShift.forEach(doctor => {
                    html += `<option value="${doctor.namaDokter}">${doctor.namaDokter}</option>`;
                });
                html += `</optgroup>`;
            }
        });
    }
    
    dokterSelect.innerHTML = html;
}

function goToDataPage() {
    loadAllData();
    displayDataCards();
    setupSearchListener();
    document.getElementById('formPage').classList.remove('active');
    document.getElementById('doctorPage').classList.remove('active');
    document.getElementById('dataPage').classList.add('active');
    window.scrollTo(0, 0);
}

function setupSearchListener() {
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    
    if (searchInput) {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        
        searchInput.addEventListener('input', function() {
            const query = this.value.trim().toLowerCase();
            clearBtn.style.display = query ? 'block' : 'none';
            filterDataCards(query);
        });
    }
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    
    searchInput.value = '';
    clearBtn.style.display = 'none';
    displayDataCards();
}

function filterDataCards(query) {
    const container = document.querySelector('.data-cards-container');
    
    if (!query) {
        displayDataCards();
        return;
    }
    
    const filteredData = allData.filter(data => 
        data.hewan.namaHewan.toLowerCase().includes(query)
    );
    
    if (filteredData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <p class="empty-state-text">Tidak ada hewan dengan nama "<strong>${query}</strong>"</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredData.map((data, index) => {
        const actualIndex = allData.indexOf(data);
        return `
        <div class="data-card" onclick="openDetailModal(${actualIndex})">
            <div class="data-card-header">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                    <div style="background-color: #2596be; color: white; border-radius: 4px; padding: 4px 8px; font-weight: bold; min-width: 30px; text-align: center;">
                        ${actualIndex + 1}
                    </div>
                    <div>
                        <h3 class="data-card-title" style="margin: 0 0 4px 0; font-weight: 600; color: #333;">${data.hewan.namaHewan || 'N/A'}</h3>
                        <p style="margin: 0; font-size: 13px; color: #888; font-weight: 400;">${data.pemilik.namaPemilik || 'N/A'}</p>
                    </div>
                </div>
                <div class="data-card-actions" onclick="event.stopPropagation()">
                    <button class="btn-card-action btn-edit" onclick="editData(${actualIndex})" title="Edit">✏️</button>
                    <button class="btn-card-action btn-delete" onclick="deleteData(${actualIndex})" title="Hapus">🗑️</button>
                </div>
            </div>
            <div class="data-card-info">
                <div class="data-card-row">
                    <span class="data-card-label">Spesies:</span>
                    <span class="data-card-value">${data.hewan.jenisHewan || 'N/A'}</span>
                </div>
                <div class="data-card-row">
                    <span class="data-card-label">Pemilik:</span>
                    <span class="data-card-value">${data.pemilik.namaPemilik || 'N/A'}</span>
                </div>
                <div class="data-card-row">
                    <span class="data-card-label">No HP:</span>
                    <span class="data-card-value">${data.pemilik.noHp || 'N/A'}</span>
                </div>
            </div>
        </div>
        `;
    }).join('');
}

function goToFormPage() {
    resetForm();
    populateDoctorSelectOptions();
    document.getElementById('dataPage').classList.remove('active');
    document.getElementById('doctorPage').classList.remove('active');
    document.getElementById('formPage').classList.add('active');
    window.scrollTo(0, 0);
}

function displayDataCards() {
    const container = document.querySelector('.data-cards-container');
    
    if (allData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p class="empty-state-text">Belum ada data pendaftaran</p>
            </div>
        `;
        return;
    }

    container.innerHTML = allData.map((data, index) => `
        <div class="data-card" onclick="openDetailModal(${index})">
            <div class="data-card-header">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                    <div style="background-color: #2596be; color: white; border-radius: 4px; padding: 4px 8px; font-weight: bold; min-width: 30px; text-align: center;">
                        ${index + 1}
                    </div>
                    <div>
                        <h3 class="data-card-title" style="margin: 0 0 4px 0; font-weight: 600; color: #333;">${data.hewan.namaHewan || 'N/A'}</h3>
                        <p style="margin: 0; font-size: 13px; color: #888; font-weight: 400;">${data.pemilik.namaPemilik || 'N/A'}</p>
                    </div>
                </div>
                <div class="data-card-actions" onclick="event.stopPropagation()">
                    <button class="btn-card-action btn-edit" onclick="editData(${index})" title="Edit">✏️</button>
                    <button class="btn-card-action btn-delete" onclick="deleteData(${index})" title="Hapus">🗑️</button>
                </div>
            </div>
            <div class="data-card-info">
                <div class="data-card-row">
                    <span class="data-card-label">Spesies:</span>
                    <span class="data-card-value">${data.hewan.jenisHewan || 'N/A'}</span>
                </div>
                <div class="data-card-row">
                    <span class="data-card-label">No HP:</span>
                    <span class="data-card-value">${data.pemilik.noHp || 'N/A'}</span>
                </div>
            </div>
            <div class="data-card-footer">
                Terdaftar: ${data.timestamp}
            </div>
        </div>
    `).join('');
}

function openDetailModal(index) {
    const data = allData[index];
    if (!data) return;

    const modalHeader = document.querySelector('.modal-header');
    const headerTitle = modalHeader.querySelector('h2');
    headerTitle.textContent = `Detail - ${data.pemilik.namaPemilik}`;
    
    // Add print button if not already exists
    let printBtn = modalHeader.querySelector('.btn-print');
    if (!printBtn) {
        printBtn = document.createElement('button');
        printBtn.className = 'btn-print';
        printBtn.innerHTML = '🖨️ Print';
        printBtn.onclick = () => printDetail(index);
        modalHeader.appendChild(printBtn);
    }
    
    const modalBody = document.querySelector('.modal-body');
    modalBody.innerHTML = `
        <div class="detail-section">
            <h3>DATA PEMILIK</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <label>Nama</label>
                    <p>${data.pemilik.namaPemilik || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>No HP</label>
                    <p>${data.pemilik.noHp || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Email</label>
                    <p>${data.pemilik.email || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Status Klien</label>
                    <p>${data.pemilik.klien || '-'}</p>
                </div>
                <div class="detail-item full">
                    <label>Alamat</label>
                    <p>${data.pemilik.alamat || '-'}</p>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h3>DATA HEWAN</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <label>Nama Hewan</label>
                    <p>${data.hewan.namaHewan || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Jenis</label>
                    <p>${data.hewan.jenisHewan || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Ras</label>
                    <p>${data.hewan.ras || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Jenis Kelamin</label>
                    <p>${data.hewan.jenisKelamin || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Status Reproduksi</label>
                    <p>${data.hewan.statusReproduksi || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Umur</label>
                    <p>${data.hewan.umur || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Warna</label>
                    <p>${data.hewan.warna || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Berat Badan</label>
                    <p>${data.hewan.beratBadan || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Riwayat Vaksin</label>
                    <p>${data.hewan.riwayatVaksin || '-'}</p>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h3>INFORMASI KUNJUNGAN</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <label>Tanggal Kunjungan</label>
                    <p>${data.kunjungan.tanggalKunjungan || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Jam Kedatangan</label>
                    <p>${data.kunjungan.jamKedatangan || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Nomor Antrian</label>
                    <p>${data.kunjungan.nomorAntrian || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Dokter PJ</label>
                    <p>${data.kunjungan.dokterPj || '-'}</p>
                </div>
                <div class="detail-item">
                    <label>Kamar Konsultasi</label>
                    <p>${data.kunjungan.kamarKonsultasi || '-'}</p>
                </div>
                <div class="detail-item full">
                    <label>Alasan Kunjungan</label>
                    <p>${Array.isArray(data.kunjungan.alasanKunjungan) ? data.kunjungan.alasanKunjungan.join(', ') : '-'}</p>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h3>INFORMASI ADMINISTRASI</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <label>Estimasi Biaya</label>
                    <p>${data.administrasi.estimasiBiaya || '-'}</p>
                </div>
                <div class="detail-item full">
                    <label>Diagnosis Klinis</label>
                    <p>${data.administrasi.diagnosisKlinis || '-'}</p>
                </div>
                <div class="detail-item full">
                    <label>Obat/Tindakan</label>
                    <p>${data.administrasi.obatTindakan || '-'}</p>
                </div>
                <div class="detail-item full">
                    <label>Riwayat Kunjungan</label>
                    <p>${data.administrasi.riwayatKunjungan || '-'}</p>
                </div>
            </div>
        </div>
    `;

    const modal = document.getElementById('detailModal');
    modal.classList.add('show');
}

function printDetail(index) {
    const data = allData[index];
    if (!data) return;

    const printWindow = window.open('', '', 'width=900,height=1100');
    const printContent = `
        <!DOCTYPE html>
        <html lang="id">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Detail Pendaftaran - ${data.pemilik.namaPemilik}</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                html, body {
                    width: 100%;
                    height: 100%;
                }
                body {
                    font-family: Arial, Helvetica, sans-serif;
                    color: #000;
                    line-height: 1.4;
                    background-color: #fff;
                }
                @page {
                    size: A4;
                    margin: 20mm;
                }
                .container {
                    width: 100%;
                    max-width: 210mm;
                    margin: 0;
                    padding: 20px;
                    background: white;
                    color: black;
                }
                .header {
                    text-align: center;
                    margin-bottom: 20px;
                    border-bottom: 2px solid #000;
                    padding-bottom: 12px;
                }
                .header h1 {
                    font-size: 16px;
                    color: #000;
                    margin-bottom: 3px;
                    font-weight: bold;
                }
                .header p {
                    font-size: 8px;
                    color: #000;
                }
                .section {
                    margin-bottom: 18px;
                    page-break-inside: avoid;
                }
                .section h2 {
                    font-size: 8px;
                    font-weight: bold;
                    background-color: #f0f0f0;
                    padding: 8px 10px;
                    border-left: 3px solid #000;
                    margin-bottom: 10px;
                    color: #000;
                }
                .grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                    margin-bottom: 12px;
                }
                .grid.full {
                    grid-template-columns: 1fr;
                }
                .item {
                    padding: 8px 0;
                    border-bottom: 1px solid #ddd;
                }
                .item label {
                    font-weight: bold;
                    color: #000;
                    display: block;
                    font-size: 8px;
                    margin-bottom: 4px;
                }
                .item p {
                    color: #000;
                    font-size: 10px;
                    font-weight: normal;
                }
                .footer {
                    text-align: center;
                    margin-top: 30px;
                    padding-top: 15px;
                    border-top: 1px solid #000;
                    font-size: 8px;
                    color: #000;
                }
                @media print {
                    html, body {
                        margin: 0;
                        padding: 0;
                        width: 210mm;
                        height: 297mm;
                    }
                    body {
                        padding: 20mm;
                    }
                    .container {
                        padding: 0;
                        max-width: 100%;
                    }
                    .section {
                        page-break-inside: avoid;
                    }
                    .footer {
                        display: block;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🐾 Purrfect Clinic</h1>
                    <p>Sistem Pendaftaran Hewan Peliharaan</p>
                </div>

                <div class="section">
                    <h2>DATA PEMILIK</h2>
                    <div class="grid">
                        <div class="item">
                            <label>Nama</label>
                            <p>${data.pemilik.namaPemilik || '-'}</p>
                        </div>
                        <div class="item">
                            <label>No HP</label>
                            <p>${data.pemilik.noHp || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Email</label>
                            <p>${data.pemilik.email || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Status Klien</label>
                            <p>${data.pemilik.klien || '-'}</p>
                        </div>
                        <div class="item full">
                            <label>Alamat</label>
                            <p>${data.pemilik.alamat || '-'}</p>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <h2>DATA HEWAN</h2>
                    <div class="grid">
                        <div class="item">
                            <label>Nama Hewan</label>
                            <p>${data.hewan.namaHewan || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Jenis</label>
                            <p>${data.hewan.jenisHewan || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Ras</label>
                            <p>${data.hewan.ras || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Jenis Kelamin</label>
                            <p>${data.hewan.jenisKelamin || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Status Reproduksi</label>
                            <p>${data.hewan.statusReproduksi || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Umur</label>
                            <p>${data.hewan.umur || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Warna</label>
                            <p>${data.hewan.warna || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Berat Badan</label>
                            <p>${data.hewan.beratBadan || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Riwayat Vaksin</label>
                            <p>${data.hewan.riwayatVaksin || '-'}</p>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <h2>INFORMASI KUNJUNGAN</h2>
                    <div class="grid">
                        <div class="item">
                            <label>Tanggal Kunjungan</label>
                            <p>${data.kunjungan.tanggalKunjungan || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Jam Kedatangan</label>
                            <p>${data.kunjungan.jamKedatangan || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Nomor Antrian</label>
                            <p>${data.kunjungan.nomorAntrian || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Dokter PJ</label>
                            <p>${data.kunjungan.dokterPj || '-'}</p>
                        </div>
                        <div class="item">
                            <label>Kamar Konsultasi</label>
                            <p>${data.kunjungan.kamarKonsultasi || '-'}</p>
                        </div>
                        <div class="item full">
                            <label>Alasan Kunjungan</label>
                            <p>${Array.isArray(data.kunjungan.alasanKunjungan) ? data.kunjungan.alasanKunjungan.join(', ') : '-'}</p>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <h2>INFORMASI ADMINISTRASI</h2>
                    <div class="grid">
                        <div class="item">
                            <label>Estimasi Biaya</label>
                            <p>${data.administrasi.estimasiBiaya || '-'}</p>
                        </div>
                        <div class="item full">
                            <label>Diagnosis Klinis</label>
                            <p>${data.administrasi.diagnosisKlinis || '-'}</p>
                        </div>
                        <div class="item full">
                            <label>Obat/Tindakan</label>
                            <p>${data.administrasi.obatTindakan || '-'}</p>
                        </div>
                        <div class="item full">
                            <label>Riwayat Kunjungan</label>
                            <p>${data.administrasi.riwayatKunjungan || '-'}</p>
                        </div>
                    </div>
                </div>

                <div class="footer">
                    <p>Dicetak pada: ${new Date().toLocaleString('id-ID')}</p>
                </div>
            </div>

            <script>
                window.print();
                window.onafterprint = function() {
                    window.close();
                };
            </script>
        </body>
        </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
}

function closeDetailModal() {
    document.getElementById('detailModal').classList.remove('show');
}

function editData(index) {
    if (index < 0 || index >= allData.length) return;

    const data = allData[index];
    tempFormData = {
        pemilik: { ...data.pemilik },
        hewan: { ...data.hewan },
        kunjungan: { ...data.kunjungan },
        administrasi: { ...data.administrasi }
    };

    editingDataIndex = index;
    currentStep = 1;
    loadFormData();
    updateStepIndicator();
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelector('.form-step[data-step="1"]').classList.add('active');
    
    document.getElementById('dataPage').classList.remove('active');
    document.getElementById('formPage').classList.add('active');
    
    closeDetailModal();
    window.scrollTo(0, 0);
}

function deleteData(index) {
    if (confirm('Yakin ingin menghapus data ini?')) {
        allData.splice(index, 1);
        saveAllData();
        displayDataCards();
        closeDetailModal();
        showNotification('Data berhasil dihapus!', 'success');
    }
}

// ==================== NOTIFICATIONS ====================

function showNotification(message, type = 'info') {
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.className = 'notification';
        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}


