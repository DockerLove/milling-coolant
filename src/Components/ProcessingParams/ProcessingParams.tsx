import { Autocomplete, TextField } from '@mui/material';
import Card from '../Card/card';
import { useMilling } from '../../Context/MillingContext';
import { millingTypes, raOptions } from '../../Dictionaries/processing';
import { findOption } from '../../Types/option';
import { blockMinus } from '../../Utils/numberInput';

// Параметры обработки (лабораторная работа №8)
export default function ProcessingParams() {
  const { values, update } = useMilling();

  return (
    <Card title="Параметры обработки">
      <Autocomplete
        options={millingTypes}
        getOptionLabel={(o) => o.label}
        isOptionEqualToValue={(o, v) => o.id === v.id}
        value={findOption(millingTypes, values.millingType)}
        onChange={(_, v) => update({ millingType: v ? v.id : null })}
        disablePortal
        renderInput={(params) => <TextField {...params} label="Тип фрезерования" />}
      />
      <TextField
        type="number"
        label="Глубина фрезерования, мм"
        value={values.depth}
        onChange={(e) => update({ depth: e.target.value })}
        onKeyDown={blockMinus}
        inputProps={{ min: 0 }}
        fullWidth
      />
      <Autocomplete
        options={raOptions}
        getOptionLabel={(o) => o.label}
        isOptionEqualToValue={(o, v) => o.id === v.id}
        value={findOption(raOptions, values.ra)}
        onChange={(_, v) => update({ ra: v ? v.id : null })}
        disablePortal
        renderInput={(params) => <TextField {...params} label="Ra, мкм" />}
      />
      <TextField
        type="number"
        label="Операция"
        value={values.operation}
        onChange={(e) => update({ operation: e.target.value })}
        onKeyDown={blockMinus}
        inputProps={{ min: 0 }}
        fullWidth
      />
    </Card>
  );
}
