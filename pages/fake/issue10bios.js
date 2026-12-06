import Head from "next/head";
import Header from "../../components/header.js";
import CenterGrayTitle from "../../components/centerGrayTitle.js";
import CenterBlackTitle from "../../components/centerBlackTitle.js";
import StandardProse from "../../components/standardProse.js";
import Footer from "../../components/footer.js";
import styles from "../../styles/Bios.module.css";
Issue10Bios.title = "issue10_bios — new_sinews";
Issue10Bios.pieceName = "issue10_bios — new_sinews";
Issue10Bios.description = "_contributor bios_new sinews_issue10_";
Issue10Bios.image = "https://www.newnewsinews.com/images/Issue9CoverMeta.jpg";

export default function Issue10Bios() {
  return (
    <>
      <Head />

      <Header />
      <span className={styles.topMargin}></span>
      <CenterBlackTitle>new_sinews</CenterBlackTitle>
      <CenterGrayTitle>
        <span className={styles.magicMint}>issue_ten</span>
      </CenterGrayTitle>
      <CenterBlackTitle>contributors</CenterBlackTitle>
      <StandardProse>
        <br />
        <br />
        <span className={styles.grayInverse}>JANCIE CREANEY</span> is a writer
        from Montreal. Her work has appeared in UDP’s <i>Second Factory</i>, <i>American
        Chordata</i>, <i>The Ex-Puritan</i>, and elsewhere. You can visit her website at
        <a
          className={styles.biosExternalLink}
          target="_blank"
          rel="noreferrer"
          href="https://jancie.neocities.org/"
        >
          {" "}
          jancie.neocities.org 
        </a>
        .
        <br />
        <br />
        <br />
      </StandardProse>
      <Footer />
    </>
  );
}
