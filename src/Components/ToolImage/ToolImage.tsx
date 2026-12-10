import { Box } from '@mui/material';
import Card from '../Card/card';
import Tool from '../../icons/Tool/Tool';
import { useStyles } from '../Content/UseStyle';

// Пример режущего инструмента (лабораторная работа №8)
export default function ToolImage() {
  const classes = useStyles();

  return (
    <Card title="Пример режущего инструмента">
      <Box className={classes.content}>
        <Tool width={321} height={321} />
      </Box>
    </Card>
  );
}
