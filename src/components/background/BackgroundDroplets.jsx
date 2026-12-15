import "./backgroundDroplets.css";

const DROPLETS = [
  { id: 1, size: 190, top: "8%", left: "6%", duration: 22, delay: 0, variant: "violet" },
  { id: 2, size: 140, top: "18%", left: "80%", duration: 19, delay: -4, variant: "indigo" },
  { id: 3, size: 240, top: "40%", left: "72%", duration: 28, delay: -9, variant: "purple" },
  { id: 4, size: 110, top: "55%", left: "10%", duration: 21, delay: -6, variant: "cyan" },
  { id: 5, size: 170, top: "72%", left: "82%", duration: 25, delay: -11, variant: "violet" },
  { id: 6, size: 130, top: "80%", left: "15%", duration: 23, delay: -3, variant: "purple" },
  { id: 7, size: 85, top: "28%", left: "22%", duration: 18, delay: -7, variant: "indigo" },
  { id: 8, size: 100, top: "64%", left: "56%", duration: 22, delay: -10, variant: "cyan" },
  { id: 9, size: 155, top: "14%", left: "46%", duration: 26, delay: -13, variant: "purple" },
  { id: 10, size: 75, top: "86%", left: "45%", duration: 19, delay: -5, variant: "violet" },
  { id: 11, size: 95, top: "45%", left: "35%", duration: 20, delay: -8, variant: "cyan" },
  { id: 12, size: 125, top: "30%", left: "88%", duration: 24, delay: -2, variant: "violet" },
];

const BackgroundDroplets = () => {
  return (
    <div className="bg-droplets" aria-hidden="true">
      {DROPLETS.map((droplet) => (
        <span
          key={droplet.id}
          className={`bg-droplet bg-droplet--${droplet.variant} bg-droplet--path-${(droplet.id % 4) + 1}`}
          style={{
            width: `${droplet.size}px`,
            height: `${droplet.size}px`,
            top: droplet.top,
            left: droplet.left,
            animationDuration: `${droplet.duration}s`,
            animationDelay: `${droplet.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundDroplets;
