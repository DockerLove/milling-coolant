import { makeStyles } from '@mui/styles';

// Стили контент-контейнера (лабораторная работа №4) и изображения инструмента (№8)
export const useStyles = makeStyles({
  container: {
    display: 'flex',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 16,
    padding: 16,
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    flex: '1 1 320px',
    gap: 16,
    minWidth: 0,
  },
  content: {
    display: 'flex',
    justifyContent: 'center',
  },
});
