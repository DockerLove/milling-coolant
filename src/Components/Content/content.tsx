import { Box } from '@mui/material';
import BlankParams from '../BlankParams/BlankParams';
import MachineParams from '../MachineParams/MachineParams';
import ToolParams from '../ToolParams/ToolParams';
import ToolImage from '../ToolImage/ToolImage';
import ProcessingParams from '../ProcessingParams/ProcessingParams';
import CoolantResult from '../CoolantResult/CoolantResult';
import { useStyles } from './UseStyle';

// Основной контейнер (лабораторная работа №4).
// Левая колонка — исходные параметры, средняя — инструмент и обработка,
// правая — результат выбора СОЖ (в лабораторных была зарезервирована для расширения).
export default function Content() {
  const classes = useStyles();

  return (
    <Box className={classes.container}>
      <Box className={classes.column}>
        <BlankParams />
        <MachineParams />
        <ToolParams />
      </Box>
      <Box className={classes.column}>
        <ToolImage />
        <ProcessingParams />
      </Box>
      <Box className={classes.column}>
        <CoolantResult />
      </Box>
    </Box>
  );
}
