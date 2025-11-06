import Image from "next/image"
import styles from "./team.module.scss"

export function generateMetadata() {
  return {
    title: "Zespół",
    description: "This is team page"
  }
}

export default function TeamPage() {
  return (
    <div>
      <h1>Zespół</h1>
      <div className={styles["person"]}>
        <div className={styles["person-img"]}>
          <Image src="/lagotto-main.jpeg" alt="lagotto" sizes="(min-width: 800px) 300px, 680px" width={0} height={0} />
        </div>
        <div>
          Lorem ipsum odor amet, consectetuer adipiscing elit. Tempor pretium accumsan nascetur aptent justo imperdiet pellentesque? Vulputate nisl dolor nisi non scelerisque; torquent hendrerit. Curae mauris senectus donec; sapien dapibus magnis netus. Ultricies facilisi pellentesque hac sagittis quis netus habitant ligula. Finibus dui natoque nibh maecenas dui curae condimentum scelerisque eget. Ex lobortis lobortis tincidunt accumsan convallis penatibus. In inceptos elit fames magna curae in ac. Netus suspendisse ad porta iaculis euismod. Vivamus sed facilisis egestas nascetur ullamcorper bibendum.

          Praesent aptent primis etiam tempus pellentesque mauris egestas. Orci fringilla pharetra nulla tristique accumsan dictumst ad sapien. Vel eu praesent; fames proin cras parturient ultrices. Curae lacinia turpis condimentum; magnis magnis primis ligula aptent. Mauris rutrum gravida rhoncus ad donec dapibus nam. Sapien fringilla porttitor sem efficitur risus. Netus elementum mi ultricies ullamcorper lorem nibh. Risus eu sit id tortor tincidunt pellentesque vestibulum nostra.

          Maecenas dui torquent himenaeos, praesent sapien sapien. Ante adipiscing felis habitant in ad eleifend. Dui leo himenaeos nunc montes morbi orci litora. Eros suscipit praesent porta auctor taciti sit platea. Velit auctor cras ligula semper nibh ornare nisl inceptos. Metus elementum quam metus malesuada platea semper mus hendrerit eu. Tempus quam dapibus posuere quam consectetur parturient montes.
        </div>
      </div>
    </div>
  )
}
