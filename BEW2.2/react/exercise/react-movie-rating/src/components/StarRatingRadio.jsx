import { Rating } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

function StarRatingRadio({ value, onChange, readOnly = false, name = 'rating' }) {
  const handleChange = (event, newValue) => {
    // MUI Rating returns null when cleared, or a number 1-5
    onChange(newValue);
  };

  return (
    <Rating
      name={name}
      value={value}
      onChange={handleChange}
      readOnly={readOnly}
      emptyIcon={<StarIcon style={{ opacity: 0.3 }} fontSize="inherit" />}
      sx={{
        '& .MuiRating-iconFilled': {
          color: '#ffc107',
        },
        '& .MuiRating-iconHover': {
          color: '#ffb300',
        },
      }}
    />
  );
}

export default StarRatingRadio;