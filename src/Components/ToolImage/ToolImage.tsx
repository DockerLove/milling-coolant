import { Box } from '@mui/material';
import Card from '../Card/card';
import Tool from '../../icons/Tool/Tool';
import { useStyles } from '../Content/UseStyle';
import { useMilling } from '../../Context/MillingContext';
import { ToolType } from '../../Dictionaries/tools';
import endMillImg from '../../assets/tools/end.webp';
import faceMillImg from '../../assets/tools/face.webp';
import diskMillImg from '../../assets/tools/disk.webp';
import cylindricalMillImg from '../../assets/tools/cylindrical.webp';

// Фото фрезы по выбранному типу (фото подобраны вручную)
const TOOL_IMAGES: Record<ToolType, string> = {
  [ToolType.End]: endMillImg,
  [ToolType.Face]: faceMillImg,
  [ToolType.Disk]: diskMillImg,
  [ToolType.Cylindrical]: cylindricalMillImg,
};

// Пример режущего инструмента (лабораторная работа №8)
export default function ToolImage() {
  const classes = useStyles();
  const { values } = useMilling();
  const photo = values.toolType ? TOOL_IMAGES[values.toolType] : null;

  return (
    <Card title="Пример режущего инструмента">
      <Box className={classes.content}>
        {photo ? (
          <img src={photo} alt="Фреза" style={{ width: 321, maxWidth: '100%', height: 'auto' }} />
        ) : (
          <Tool width={321} height={321} />
        )}
      </Box>
    </Card>
  );
}
