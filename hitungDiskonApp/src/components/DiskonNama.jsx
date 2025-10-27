// src/components/DiskonNama.jsx
import React, { useState } from "react";
import "./DiskonNama.css";

const DiskonNama = () => {
   const [nama, setNama] = useState("");
   const [panjangNama, setPanjangNama] = useState(0);
   const [totalPembelian, setTotalPembelian] = useState(0);
   const [diskon, setDiskon] = useState(0);
   const [hargaDiskon, setHargaDiskon] = useState(0);

   const handleSubmit = (e) => {
      e.preventDefault();

      // Menghapus spasi dari nama untuk menghitung jumlah huruf
      const namaTanpaSpasi = nama.replace(/\s/g, "");
      const panjangNamaBaru = namaTanpaSpasi.length;

      // Menghitung jumlah diskon
      const diskonBaru = panjangNamaBaru;

      // Menghitung harga setelah diskon
      const hitungHargaDiskon = totalPembelian * (diskonBaru / 100);
      const hargaDiskonBaru = totalPembelian - hitungHargaDiskon;

      // Mengupdate state
      setPanjangNama(panjangNamaBaru);
      setDiskon(diskonBaru);
      setHargaDiskon(hargaDiskonBaru);
   };

   return (
      <div style={{ margin: "20px auto", textAlign: "Center" }}>
         <h2>Program Diskon Berdasarkan Panjang Nama</h2>
         <form onSubmit={handleSubmit}>
            <label>
               Total harga Pembelian:
               <input
                  type="number"
                  value={totalPembelian}
                  onChange={(e) => setTotalPembelian(Number(e.target.value))}
                  style={{ marginLeft: "10px" }}
               />
            </label>
            <br></br> <br></br>
            <label>
               Masukkan Nama Pelanggan:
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
            <p>Panjang Nama: {panjangNama}</p>
            <p>Total Diskon: {diskon}%</p>
            <p>
               <strong>Harga Pembelian Setelah Diskon: {hargaDiskon}</strong>
            </p>
         </div>
      </div>
   );
};

export default DiskonNama;
