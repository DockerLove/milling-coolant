import { Autocomplete, TextField, Typography } from '@mui/material';
import Card from '../Card/card';
import { useMilling } from '../../Context/MillingContext';
import { machines } from '../../Dictionaries/machines';

// Параметры станка (лабораторная работа №6)
export default function MachineParams() {
  const { values, update } = useMilling();

  return (
    <Card title="Параметры станка">
      <Autocomplete
        options={machines}
        getOptionLabel={(o) => o.name}
        isOptionEqualToValue={(o, v) => o.id === v.id}
        value={values.machine}
        onChange={(_, v) => update({ machine: v })}
        renderInput={(params) => <TextField {...params} label="Станок" />}
      />
      {values.machine && (
        <Typography variant="body2">Мощность станка: {values.machine.power} кВт</Typography>
      )}
    </Card>
  );
}
