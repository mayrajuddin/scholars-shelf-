import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ReadLists from "../../components/Book/ReadLists";
import Wishlists from "../../components/Book/Wishlists";

const Collections = () => {
  return (
    <div className="w-3/4 mx-auto">
        <h2 className="text-2xl py-6 bg-neutral-content text-center my-6 rounded-lg font-semibold">Books</h2>
      <Tabs>
        <TabList>
          <Tab>Read Lists</Tab>
          <Tab>Wishlists</Tab>
        </TabList>
        <TabPanel>
          <ReadLists />
        </TabPanel>
        <TabPanel>
          <Wishlists />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Collections;
