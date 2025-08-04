const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

const enabledSettingsList = Object.entries(settings)
  .filter(([, value]) => value === true)
  .map(([key, value]) => `${key}: ${value}`);
console.log(enabledSettingsList);

const trueCount = enabledSettingsList.length;
console.log(trueCount);

const filteredEntries = Object.entries(settings).filter(([, value]) => value === true);
console.log(filteredEntries);

const filteredSettingsObject = Object.fromEntries(filteredEntries);
console.log(filteredSettingsObject);
