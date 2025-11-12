import Card from "@/module/Card";
import Sidbar from "@/module/Sidbar";
import styles from "@/template/BuyResidentialsPage.module.css";

function BuyResidenttialPage({ data }) {
  return (
    <div className={styles.container}>
      <div className={styles.sidbar}>
        <Sidbar />
      </div>
      <div className={styles.main}>
        {data.length ? null : (
          <p className={styles.text}>هیچ آگهی ثبت نشده است</p>
        )}
        {data.map((profile) => (
          <Card key={profile._id} data={profile} />
        ))}
      </div>
    </div>
  );
}

export default BuyResidenttialPage;
