export type Size = {
  width: number;
  height: number;
};

export type SectionsObject = Record<string, string>;

export type ConsoleData = {
  size: Size;
  headerVisible: boolean;
  sections: SectionsObject;
  activeId: string;
};

export type ConsoleComponentButtonsProps = {
  callbacks: {
    minimize: () => void;
    maximize: () => void;
    close: () => void;
  };
};

export type HamburgerProps = {
  onClick: () => void;
  showWhen: boolean;
};

export type ConsoleComponentHeaderLinksProps = {
  consoleSize: Size;
  sections: SectionsObject;
  activeId: string;
  menuVisibility: boolean;
  isMobile: boolean;
  onSelect: (id: string) => void;
  onCloseMenu: () => void;
};
