import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import GameCard from '@/components/arcade/components/GameCard.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';

/* Filtered view used for a selected category or a search (the content document's category page:
   "Browse and play", search, empty state and "Load more"). */
export default function CategoryGrid({ title, icon, games, query, shown, onMore, onReset }) {
  const visible = games.slice(0, shown);
  const meta = query ? `${games.length} ${games.length === 1 ? 'result' : 'results'} for “${query}”` : `${games.length} ${games.length === 1 ? 'game' : 'games'} · Browse and play`;
  return (
    <section className="ar-grid-s" aria-labelledby="ar-grid-h">
      <SectionHead id="ar-grid-h" icon={icon} title={title} meta={meta}>
        <button type="button" className="ar-va" onClick={onReset}><ArcadeIcon name="chevL" />Lobby</button>
      </SectionHead>
      {games.length ? (
        <>
          <div className="ar-grid">
            {visible.map((game, i) => <GameCard key={game.id} game={game} priority={i < 6} />)}
          </div>
          {games.length > shown ? (
            <div className="ar-load"><button type="button" className="btn gh" onClick={onMore}>Load more</button></div>
          ) : null}
        </>
      ) : (
        <div className="ar-empty" role="status">
          <img src="/images/arcade/genie-think.png" alt="" width="96" height="96" />
          <h3>No games found.</h3>
          <p>Try another provider or search.</p>
          <button type="button" className="btn sm gh" onClick={onReset}>Back to Lobby</button>
        </div>
      )}
    </section>
  );
}
