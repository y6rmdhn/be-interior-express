import { Request, Response } from "express";

export default {
  async dummy(req: Request, res: Response) {
    try {
      // dummy
      const dataPalsu = [
        { id: 1, nama: "Kursi Kayu Jati", harga: 500000 },
        { id: 2, nama: "Meja Kantor Minimalis", harga: 1200000 },
        { id: 3, nama: "Lampu Hias Gantung", harga: 350000 },
      ];

      return res.status(200).json({
        message: "Berhasil mengambil data dummy",
        data: dataPalsu,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Server error",
        error: error,
      });
    }
  },
};
