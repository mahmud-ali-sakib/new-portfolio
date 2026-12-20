import PropTypes from "prop-types";

const SkillCard = ({
  imgSrc,
  label,
  desc,
  classes
}) => {
  return (
    <div className={'flex items-center gap-3 ring-2 ring-inset ring-zinc-50/10 rounded-2xl p-3 hover:bg-zinc-800 transition-colors duration-300 group ' + classes}>
      <figure className="bg-sky-700/50 rounded-lg overflow-hidden w-12 h-12 p-2 group-hover:bg-zinc-900 transition-colors duration-300">
        <img 
        src={imgSrc} 
        width={32}
        height={32}
        alt={label}
        className="" />
      </figure>

      <div>
        <h3>{label}</h3>

        {desc && <p className="text-zinc-400 text-sm">{desc}</p>}
      </div>
    </div>
  );
};

SkillCard.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  desc: PropTypes.string,
  classes: PropTypes.string
}

export default SkillCard;