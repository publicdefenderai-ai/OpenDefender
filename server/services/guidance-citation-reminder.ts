export function citationReminder(language?: string) {
  if (language?.startsWith('es')) return {
    area: 'Referencias legales', note: 'Las citas pueden ser incorrectas o estar desactualizadas. Un abogado puede confirmar el texto vigente y si corresponde al caso.',
  };
  if (language?.startsWith('zh')) return {
    area: '法律引用', note: '引用的法律条文可能有误或已经过时。律师可以核实现行条文及其是否适用于本案。',
  };
  return { area: 'Statute Citations', note: 'Citations may be incorrect or out of date. A lawyer can confirm the current text and whether it applies.' };
}
