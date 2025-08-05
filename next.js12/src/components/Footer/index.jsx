import Image from "next/image";
import FooterStyles from "src/components/Footer/Footer.module.css";

export const Footer = () =>{
    return (
      <div>
        <footer className={FooterStyles.footer}>
          <a
            href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Thanks by{" "}
            <span className={FooterStyles.logo}>
              <Image
                src="/vercel.svg"
                alt="Vercel Logo"
                width={72}
                height={16}
              />
            </span>
          </a>
        </footer>
      </div>
    );
}
