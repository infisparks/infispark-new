import Image from "next/image";
export default function FoundersSection() {
  return (
    <section className="block-space stage about" id="founders">
      <div id="why-infispark">
        <div className="kicker">About Infispark</div>
        <h2>Meet the founders</h2>
        <p>
          Based in BKC, Mumbai, we bring engineering and marketing together. Our
          founders work with you from the first product sketch through launch
          and ongoing support.
        </p>
      </div>
      {[
        ["Shaikh Mudassir", "Technology & engineering", "ShaikhMudassir"],
        ["Moin Zariwala", "Marketing & strategy", "moinzariwala"],
      ].map(([name, role, file]) => (
        <div key={name}>
          <Image
            src={"/founder/" + file + ".png"}
            alt={name}
            width={340}
            height={340}
          />
          <h3>{name}</h3>
          <p>{role}</p>
        </div>
      ))}
    </section>
  );
}
