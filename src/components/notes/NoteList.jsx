import NoteCard from './NoteCard';

export default function NoteList({ notes }) {
  return (
    <ul className="note-grid">
      {notes.map((note) => (
        <li key={note.id}>
          <NoteCard note={note} />
        </li>
      ))}
    </ul>
  );
}
