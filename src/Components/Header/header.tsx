import { ChangeEvent, useRef, useState } from 'react';
import { Alert, AppBar, Box, Button, Snackbar, Toolbar, Typography } from '@mui/material';
import { useMilling } from '../../Context/MillingContext';
import { parseCalculation, saveCalculation } from '../../Utils/calculationFile';
import { EMPTY_VALUES } from '../../Types/milling';
import { HeaderItem, HeaderMenuItem } from './types';

const menuItems: HeaderMenuItem[] = [
  { id: HeaderItem.Reset, title: 'Сбросить' },
  { id: HeaderItem.Open, title: 'Открыть расчет' },
  { id: HeaderItem.Save, title: 'Сохранить расчет' },
];

interface Notice {
  severity: 'success' | 'error';
  text: string;
}

export function Header() {
  const { values, update } = useMilling();
  const fileInput = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  const handleClick = (id: HeaderItem) => {
    if (id === HeaderItem.Save) {
      saveCalculation(values);
      setNotice({ severity: 'success', text: 'Расчет сохранён в файл' });
    } else if (id === HeaderItem.Reset) {
      update(EMPTY_VALUES);
      setNotice({ severity: 'success', text: 'Параметры сброшены' });
    } else {
      fileInput.current?.click();
    }
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // позволяет открыть тот же файл повторно
    if (!file) return;

    try {
      const loaded = parseCalculation(await file.text());
      update(loaded);
      setNotice({ severity: 'success', text: 'Расчет загружен' });
    } catch (err) {
      setNotice({
        severity: 'error',
        text: err instanceof Error ? err.message : 'Не удалось открыть файл',
      });
    }
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Разработка алгоритма автоматического выбора СОЖ для фрезерования
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {menuItems.map((mi) => (
            <Button key={mi.id} color="inherit" onClick={() => handleClick(mi.id)}>
              {mi.title}
            </Button>
          ))}
        </Box>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={handleFile}
        />
      </Toolbar>
      <Snackbar
        open={notice !== null}
        autoHideDuration={4000}
        onClose={() => setNotice(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {notice ? (
          <Alert severity={notice.severity} onClose={() => setNotice(null)}>
            {notice.text}
          </Alert>
        ) : (
          <span />
        )}
      </Snackbar>
    </AppBar>
  );
}
