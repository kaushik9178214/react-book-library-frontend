import { MDBTabs, MDBTabsItem, MDBTabsLink } from "mdb-react-ui-kit";
import type { Tab } from "../types";

export default function TabComponent({
  tabNames,
  onClick,
  activeTab,
}: {
  tabNames: Tab[];
  onClick: (tab: string) => void;
  activeTab: string;
}) {
  return (
    <MDBTabs fill>
      {tabNames.map((tab) => (
        <MDBTabsItem key={tab.value}>
          <MDBTabsLink
            onClick={() => onClick(tab.value)}
            active={activeTab === tab.value}
          >
            {tab.name}
          </MDBTabsLink>
        </MDBTabsItem>
      ))}
    </MDBTabs>
  );
}
