import { useEffect, useState } from 'react';
import { Alert, CircularProgress, List, ListItem, ListItemText, Typography } from '@mui/material';
import Card from '../Card/card';
import { useMilling } from '../../Context/MillingContext';
import { selectCoolant } from '../../Algorithm/coolantSelector';
import { COOLANT_INFO } from '../../Dictionaries/coolants';

// Результат автоматического выбора СОЖ (тема курсового проекта)
export default function CoolantResult() {
  const { values } = useMilling();
  const result = selectCoolant(values);

  const [aiText, setAiText] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Ключ, по которому понимаем, что результат поменялся
  const resultKey = result.ok ? `${result.best}|${JSON.stringify(values)}` : '';

  useEffect(() => {
    if (!result.ok) return;
    setAiLoading(true);
    setAiText(null);
    fetch('/api/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        coolant: COOLANT_INFO[result.best].label,
        alternative: COOLANT_INFO[result.alternative].label,
        material: values.material,
        toolType: values.toolType,
        toolMaterial: values.toolMaterial,
        toolDiameter: values.toolDiameter,
        millingType: values.millingType,
        depth: values.depth,
        ra: values.ra,
      }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('HTTP'))))
      .then((d: { text: string }) => setAiText(d.text))
      .catch(() => setAiText('Рекомендация ИИ сейчас недоступна'))
      .finally(() => setAiLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resultKey]);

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
          <Typography variant="subtitle2">Рекомендация ИИ (GigaChat):</Typography>
          {aiLoading ? (
            <CircularProgress size={20} />
          ) : (
            <Typography variant="body2">{aiText}</Typography>
          )}
        </>
      )}
    </Card>
  );
}
