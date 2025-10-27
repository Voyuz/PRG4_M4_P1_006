// src/components/NamaAnalyzer.jsx
import React, { useState } from "react";
import "./NamaAnalyzer.css";

const NamaAnalyzer = () => {
   const [nama, setNama] = useState("");
   const [panjangNama, setPanjangNama] = useState(0);
   const [jumlahKata, setJumlahKata] = useState(0);
   const [total, setTotal] = useState(0);

   const handleSubmit = (e) => {
      e.preventDefault();

      // Menghapus spasi dari nama untuk menghitung jumlah huruf
      const namaTanpaSpasi = nama.replace(/\s/g, "");
      const panjangNamaBaru = namaTanpaSpasi.length;

      // Menghitung jumlah kata dengan memisahkan berdasarkan spasi
      const kataArray = nama.trim().split(/\s+/);
      const jumlahKataBaru = kataArray.length;

      // Mengupdate state
      setPanjangNama(panjangNamaBaru);
      setJumlahKata(jumlahKataBaru);
      setTotal(panjangNamaBaru + jumlahKataBaru);
   };

   return (
      <div style={{ margin: "20px auto", textAlign: "Center" }}>
         <h2>Analisis Nama</h2>
         <form onSubmit={handleSubmit}>
            <label>
               Masukkan Nama:
               <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  style={{ marginLeft: "10px" }}
               />
            </label>
            <br></br>
            <br></br>
            <button type="submit" style={{ marginTop: "10px" }}>
               Hitung
            </button>
            <br></br>
            <br></br>
         </form>
         <div style={{ marginTop: "20px" }}>
            <p>Panjang Nama (tanpa spasi): {panjangNama}</p>
            <p>Jumlah kata: {jumlahKata}</p>
            <p>
               <strong>Total (Panjang Nama + Jumlah Kata): {total}</strong>
            </p>
         </div>
      </div>
   );
};

export default NamaAnalyzer;
