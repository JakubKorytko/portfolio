import Image from "next/image";
import type { ConsoleComponentButtonsProps } from "./ConsoleComponent.type";
import styles from "./ConsoleComponent.module.scss";

const noop = () => undefined;

function ConsoleComponentButtons({
  callbacks = { minimize: noop, maximize: noop, close: noop },
}: Partial<ConsoleComponentButtonsProps>) {
  const { minimize, maximize, close } = callbacks;

  return (
    <div className={styles["console-header-buttons"]}>
      <button
        type="button"
        className={styles["console-header-button"]}
        onClick={minimize}
        aria-label="Minimize"
      >
        <Image
          src="/icons/minimize.svg"
          alt=""
          width={20}
          height={20}
          className={`h-full w-full ${styles["filter-BEBEBE"]}`}
        />
      </button>
      <button
        type="button"
        className={styles["console-header-button"]}
        onClick={maximize}
        aria-label="Maximize"
      >
        <Image
          src="/icons/maximize.svg"
          alt=""
          width={20}
          height={20}
          className={`h-full w-full ${styles["filter-BEBEBE"]}`}
        />
      </button>
      <button
        type="button"
        className={styles["console-header-button"]}
        onClick={close}
        aria-label="Close"
      >
        <Image
          src="/icons/close.svg"
          alt=""
          width={20}
          height={20}
          className={`h-full w-full ${styles["filter-C77777"]}`}
        />
      </button>
    </div>
  );
}

export default ConsoleComponentButtons;
