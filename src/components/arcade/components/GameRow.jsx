import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import GameCard from '@/components/arcade/components/GameCard.jsx';
import Rail from '@/components/site/Rail.jsx';

/* A category row of game cards, ending with a "View All" tile that opens the category's filtered view. */
export default function GameRow({ id, title, icon, games, onViewAll }) {
  return (
    <Rail
      id={`row-${id}`} title={title} icon={icon}
      meta={`${games.length} ${games.length === 1 ? 'game' : 'games'}`}
      actions={<button type="button" className="ar-va" onClick={onViewAll}>View All</button>}
    >
      {games.map((game) => <GameCard key={game.id} game={game} />)}
      <button type="button" className="ar-more" onClick={onViewAll}>
        <span className="ar-more-in">
          <span className="ar-more-i"><ArcadeIcon name="grid" /></span>
          <b>View All</b>
          <small>{title}</small>
        </span>
      </button>
    </Rail>
  );
}
