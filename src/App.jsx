import { NoteProvider } from './context/NoteContext';
import NoteList from './components/NoteList';

function App() {
  return (
    <NoteProvider>
      <NoteList />
    </NoteProvider>
  );
}

export default App;
