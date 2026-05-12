import LogoIcon from "@/assets/logo.svg";

export function Logo() {
  return (
    <div className="flex justify-center items-center gap-2">
      <img src={LogoIcon} />
      <div className="text-lg font-medium">PhotoFleet</div>
    </div>
  );
}
