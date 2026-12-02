export type ClientLogo = {
  name: string;
  src: string;
  /** Ukuran asli berkas — dipakai menghitung lebar trek marquee. */
  w: number;
  h: number;
};

export const LOGOS: ClientLogo[] = [
  { name: "Client 1", src: "/images/clients/logo1.svg", w: 2936, h: 845 },
  { name: "Client 2", src: "/images/clients/logo2.svg", w: 500, h: 500 },
  { name: "Client 3", src: "/images/clients/logo3.svg", w: 500, h: 500 },
  { name: "Stasiun Cahaya Logistik", src: "/images/clients/logo4.png", w: 480, h: 96 },
  { name: "506", src: "/images/clients/logo5.png", w: 140, h: 160 },
];
