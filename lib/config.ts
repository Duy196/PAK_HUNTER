// TODO: điền tên server thật trước khi deploy production.
export const SERVER_NAME = "Làng Cổ Erathia";
export const SERVER_TAGLINE = "Vương quốc trung cổ giữa lòng Minecraft";

export const DISCORD_INVITE_URL = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL ?? "#";

export const PILLARS = [
  {
    id: "survival",
    title: "Sinh Tồn Nhập Vai",
    subtitle: "Vương quốc & Kinh tế",
    description:
      "Gia nhập một vương quốc, dựng lãnh địa, giao thương và xây dựng sự nghiệp trong một nền kinh tế sống động do chính dân làng vận hành.",
    icon: "crown",
  },
  {
    id: "creative",
    title: "Xây Dựng Sáng Tạo",
    subtitle: "Kiến trúc tự do",
    description:
      "Thỏa sức kiến tạo những công trình trung cổ hoành tráng — từ lâu đài đá đến làng mạc cổ kính — trong không gian dành riêng cho người xây dựng.",
    icon: "hammer",
  },
  {
    id: "pvp",
    title: "PvP Phe Phái",
    subtitle: "Chiến tranh lãnh thổ",
    description:
      "Tập hợp phe cánh, tuyên chiến, phòng thủ lãnh thổ và giành quyền kiểm soát vùng đất trong các trận chiến phe phái đầy chiến thuật.",
    icon: "sword",
  },
  {
    id: "narrative",
    title: "Cốt Truyện Nhập Vai",
    subtitle: "Thế giới sống động",
    description:
      "Đắm mình trong câu chuyện xuyên suốt do đội ngũ dẫn dắt, với các sự kiện, phe phái và số phận nhân vật gắn liền với vận mệnh vương quốc.",
    icon: "scroll",
  },
] as const;
