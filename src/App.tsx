import { useSelector } from 'react-redux';
import './App.css';
import { ConsoleTable } from './components/ConsoleTable/ConsoleTable';
import { TabPanel } from './components/TabPanel/TabPanel';
import { UpsertModal } from './components/UpsertModal/UpsertModal';
import { selectUpsertModal } from './store/upsertModal/select';
import { useState } from 'react';

const App = () => {
  const [selectedHandbookId, setSelectedHandbookId] = useState<number>(30);

  const upsertModalIsOpen = useSelector(selectUpsertModal);

  const handleTabChange = (newValue: number) => {
    setSelectedHandbookId(newValue);
  };
  console.log("render App");
  return (
    <>
      { upsertModalIsOpen && <UpsertModal/> }
      <TabPanel onSelectedHandbookId={handleTabChange} />
      <ConsoleTable selectedHandbookId={selectedHandbookId} />
    </>
  )
}

export default App
