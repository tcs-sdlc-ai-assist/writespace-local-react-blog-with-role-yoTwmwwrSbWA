import PropTypes from 'prop-types';

/**
 * Reusable dashboard stat tile component.
 * @param {object} props
 * @param {string} props.icon - Emoji or text to display in the icon circle.
 * @param {string} props.label - Description text (e.g. 'Total Posts').
 * @param {number} props.value - Numeric value to display.
 * @param {string} props.color - Tailwind background class for the icon circle (e.g. 'bg-blue-100').
 * @returns {JSX.Element}
 */
export default function StatCard({ icon, label, value, color }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${color}`}
        >
          {icon}
        </div>
        <div>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
          <p className="text-sm text-gray-500 mt-1">{label}</p>
        </div>
      </div>
    </div>
  );
}

StatCard.propTypes = {
  icon: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  color: PropTypes.string.isRequired,
};
