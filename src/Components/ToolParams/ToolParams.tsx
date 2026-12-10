import { Autocomplete, TextField } from '@mui/material';
import Card from '../Card/card';
import Tool from '../../icons/Tool/Tool';
import { useMilling } from '../../Context/MillingContext';
import { toolTypes, toolMaterials } from '../../Dictionaries/tools';
import { findOption } from '../../Types/option';
import { blockMinus } from '../../Utils/numberInput';

// Параметры фрезы (лабораторная работа №7)
export default function ToolParams() {
  const { values, update } = useMilling();

  return (
    <Card title="Параметры фрезы">
      <Autocomplete
        options={toolTypes}
        getOptionLabel={(o) => o.label}
        isOptionEqualToValue={(o, v) => o.id === v.id}
        value={findOption(toolTypes, values.toolType)}
        onChange={(_, v) => update({ toolType: v ? v.id : null })}
        renderInput={(params) => <TextField {...params} label="Тип фрезы" />}
      />
      <Autocomplete
        options={toolMaterials}
        getOptionLabel={(o) => o.label}
        isOptionEqualToValue={(o, v) => o.id === v.id}
        value={findOption(toolMaterials, values.toolMaterial)}
        onChange={(_, v) => update({ toolMaterial: v ? v.id : null })}
        renderInput={(params) => <TextField {...params} label="Материал режущей части" />}
      />
      <TextField
        type="number"
        label="Диаметр фрезы, мм"
        value={values.toolDiameter}
        onChange={(e) => update({ toolDiameter: e.target.value })}
        onKeyDown={blockMinus}
        inputProps={{ min: 0 }}
        fullWidth
      />
    </Card>
  );
}
