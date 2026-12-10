import { Alert, List, ListItem, ListItemText, Typography } from '@mui/material';
import Card from '../Card/card';
import { useMilling } from '../../Context/MillingContext';
import { selectCoolant } from '../../Algorithm/coolantSelector';
import { COOLANT_INFO } from '../../Dictionaries/coolants';

// Результат автоматического выбора СОЖ (тема курсового проекта)
export default function CoolantResult() {
  const { values } = useMilling();
  const result = selectCoolant(values);

  return (
    <Card title="Выбор СОЖ">
      {!result.ok ? (
        <Alert severity="info">Для расчёта заполните: {result.missing.join(', ')}.</Alert>
      ) : (
        <>
          <Typography variant="h6">{COOLANT_INFO[result.best].label}</Typography>
          <Typography variant="body2">
            Концентрация: {COOLANT_INFO[result.best].concentration}
          </Typography>
          <Typography variant="body2">
            Альтернатива: {COOLANT_INFO[result.alternative].label}
          </Typography>
          <Typography variant="subtitle2">Обоснование:</Typography>
          <List dense disablePadding>
            {result.reasons.map((r, i) => (
              <ListItem key={i} disableGutters>
                <ListItemText primary={r} />
              </ListItem>
            ))}
          </List>
        </>
      )}
    </Card>
  );
}
