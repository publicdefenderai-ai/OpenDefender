const categoryLabels: Record<string, string> = {
  drivers_license: "Driver's License",
  immigration: 'Immigration Status',
  housing: 'Housing',
  employment: 'Employment & Licensing',
  custody: 'Child Custody',
  benefits: 'Public Benefits',
  firearms: 'Firearms Rights',
  registry: 'Sex Offender Registry',
  supervision_revocation: 'Probation / Parole',
  other: 'Other Consequence',
};
const categoryLabelsEs: Record<string, string> = {
  drivers_license: 'Licencia de Conducir',
  immigration: 'Estado Migratorio',
  housing: 'Vivienda',
  employment: 'Empleo y Licencias',
  custody: 'Custodia de Menores',
  benefits: 'Beneficios Públicos',
  firearms: 'Derecho a Portar Armas',
  registry: 'Registro de Ofensores Sexuales',
  supervision_revocation: 'Probatoria / Libertad Condicional',
  other: 'Otra Consecuencia',
};
const categoryLabelsZh: Record<string, string> = { drivers_license: '驾驶执照', immigration: '移民身份', housing: '住房', employment: '就业与职业许可', custody: '子女监护权', benefits: '公共福利', firearms: '枪支相关权利', registry: '性犯罪者登记', supervision_revocation: '缓刑／假释', other: '其他后果' };

const services: Record<string, [string, string, string]> = {
  legal_aid: ['Legal aid', 'Asistencia legal', '法律援助'],
  mental_health: ['Mental health', 'Salud mental', '心理健康'],
  public_defender: ['Public defender', 'Defensoría pública', '公设辩护人'],
  court: ['Court', 'Tribunal', '法院'],
  support: ['Support', 'Apoyo', '支持'],
  national: ['National resources', 'Recursos nacionales', '全国资源'],
};

export function topicLabel(key: string, language: string) {
  const es = language.startsWith('es'), zh = language.startsWith('zh');
  const labels = zh ? categoryLabelsZh : es ? categoryLabelsEs : categoryLabels;
  if (Object.hasOwn(labels, key)) return labels[key];
  if (Object.hasOwn(services, key)) return services[key][zh ? 2 : es ? 1 : 0];
  return /^[a-z]+(?:_[a-z]+)+$/.test(key) ? key[0].toUpperCase() + key.slice(1).replaceAll('_', ' ') : key;
}

export function priorityLabel(value: string, language: string): string {
  const labels: Record<string, [string, string]> = {
    URGENT: ['URGENTE', '紧急'], HIGH: ['ALTA', '高优先级'], MEDIUM: ['MEDIA', '中优先级'], LOW: ['BAJA', '低优先级'],
    CRITICAL: ['CRÍTICA', '关键'], IMPORTANT: ['IMPORTANTE', '重要'], NORMAL: ['NORMAL', '普通'],
  };
  const localized = labels[value?.toUpperCase()];
  if (!localized) return value;
  return language.startsWith('zh') ? localized[1] : language.startsWith('es') ? localized[0] : value;
}
