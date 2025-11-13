// Class induk untuk sistem cuti
class Leave {
  constructor() {
    this.annualLeave = 12;     // Cuti Tahunan
    this.sickLeave = 2;        // Cuti Sakit
    this.maternityLeave = 90;  // Cuti Melahirkan
  }

  // Method umum untuk memeriksa kuota
  checkQuota(requested, available, leaveType) {
    if (requested > available) {
      console.log(`Kuota anda tidak cukup untuk mengajukan ${leaveType}.`);
      console.log(`Kuota tersisa: ${available} hari, tetapi anda meminta ${requested} hari.\n`);
      return false;
    } else {
      console.log(`Pengajuan ${leaveType} selama ${requested} hari disetujui.`);
      console.log(`Sisa kuota ${leaveType}: ${available - requested} hari.\n`);
      return true;
    }
  }
}

// Kelas turunan untuk tiap jenis cuti
class AnnualLeave extends Leave {
  applyLeave(days) {
    console.log("=== Pengajuan Cuti Tahunan ===");
    this.checkQuota(days, this.annualLeave, "Cuti Tahunan");
  }
}

class SickLeave extends Leave {
  applyLeave(days) {
    console.log("=== Pengajuan Cuti Sakit ===");
    this.checkQuota(days, this.sickLeave, "Cuti Sakit");
  }
}

class MaternityLeave extends Leave {
  applyLeave(days) {
    console.log("=== Pengajuan Cuti Melahirkan ===");
    this.checkQuota(days, this.maternityLeave, "Cuti Melahirkan");
  }
}

// Contoh penggunaan:
const karyawan1 = new AnnualLeave();
karyawan1.applyLeave(5); // contoh pengajuan 5 hari

const karyawan2 = new SickLeave();
karyawan2.applyLeave(3); // contoh pengajuan lebih dari kuota (harus ditolak)

const karyawan3 = new MaternityLeave();
karyawan3.applyLeave(60); // contoh pengajuan valid