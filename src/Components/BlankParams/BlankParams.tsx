import { Autocomplete, TextField } from '@mui/material';
import Card from '../Card/card';
import { useMilling } from '../../Context/MillingContext';
import { blankMaterials } from '../../Dictionaries/blankMaterials';
import { findOption } from '../../Types/option';

// Параметры заготовки (лабораторная работа №2)
export default function BlankParams() {
  const { values, update } = useMilling();

  return (
    <Card title="Параметры заготовки">
      <Autocomplete
        options={blankMaterials}
        getOptionLabel={(o) => o.label}
        isOptionEqualToValue={(o, v) => o.id === v.id}
        value={findOption(blankMaterials, values.material)}
        onChange={(_, v) => update({ material: v ? v.id : null })}
        renderInput={(params) => <TextField {...params} label="Материалы" />}
      />
    </Card>
  );
}
