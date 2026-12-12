import { effect } from "@preact/signals";

import "./styles/settings.css";

import { showToolips, showDialog } from "../store/notes.helper.js";
import { general, appearance, editor, keyboardShortcuts } from "../store/settings.store.js";
import { deleteAllNotesDB, exportDatabase, importDatabase } from "../database/db.web.js";
import { safeRun } from "../utils/error_handler.js";

import Switch from "./switch.jsx";

const SettingsCard = ({ name, settings }) => {
  const notify = () => showToolips("Reload the app to apply your changes");

  const handleInputChange = (e) => {
    const property = e.target.name;
    const update = e.target.value;
    const type = e.target.type;
    const max = settings.value[property].max;

    settings.value = { ...settings.value, [property]: { type, value: update, max } };
  };

  const handleSwitchChange = (e) => {
    const property = e.target.dataset.name;
    const update = e.target.checked;

    settings.value = { ...settings.value, [property]: { type: "switch", value: update } };
  };

  const handleColorChange = (e) => {
    const property = e.target.name;
    const update = e.target.value;

    settings.value = { ...settings.value, [property]: { type: "color", value: update } };
  };

  const handleSelectChange = (e) => {
    const property = e.target.name;
    const update = e.target.value;
    const options = settings.value[property].options;

    settings.value = { ...settings.value, [property]: { type: "select", value: update, options } };
  };

  return (
    <div className="settings-card">
      <h2 className="heading">{name}</h2>
      <div className="settings-content">
        {Object.entries(settings.value).map((setting) => (
          <div className="setting">
            <label>{setting[0]}</label>
            {setting[1].type === "range" && (
              <input
                type="range"
                value={setting[1].value}
                min="0"
                max={setting[1].max}
                className="input"
                name={setting[0]}
                onMouseUp={handleInputChange}
                onTouchend={handleInputChange}
              />
            )}
            {setting[1].type === "color" && (
              <input
                type="color"
                value={setting[1].value}
                name={setting[0]}
                onChange={handleColorChange}
              />
            )}
            {setting[1].type === "switch" && (
              <Switch value={setting[1].value} name={setting[0]} onChange={handleSwitchChange} />
            )}
            {setting[1].type === "select" && (
              <select onChange={handleSelectChange} name={setting[0]} value={setting[1].value}>
                {setting[1].options.map((value) => (
                  <option value={value}>{value}</option>
                ))}
              </select>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const Settings = () => {
  effect(() => {
    localStorage.setItem("settings_general", JSON.stringify(general.value));
    localStorage.setItem("settings_appearance", JSON.stringify(appearance.value));
    localStorage.setItem("settings_editor", JSON.stringify(editor.value));
    localStorage.setItem("settings_keyboardShortcuts", JSON.stringify(keyboardShortcuts.value));
    localStorage.setItem("settings_saved", "true");
  });

  const deleteAllNote = () => {
    showDialog("Delete All Notes", "Are you sure you want to delete all of your notes? This action cannot be undone.").then(
      async (action) => {
        if (action !== "ok") return;

        const [_, error] = await safeRun(
          async () => await deleteAllNotesDB(),
          "Failed to delete notes.",
        );

        if (!error) showToolips("All notes deleted.");
      },
    );
  };
  const exportNotes = async () => {
    const [_, error] = await safeRun(async () => {
      const blob = await exportDatabase();

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.style.display = "hidden";
      link.download = "theora-backup.json";

      document.body.appendChild(link);
      link.click();

      // Clean Up
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });

    if (!error) showToolips("Your notes have been exported.");
  };

  const importNotes = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";

    input.onchange = async () => {
      const [data, error] = await safeRun(async () => {
        await importDatabase(input.files[0]);
        showToolips("Your notes have been imported.");
      }, "Failed to import notes.");
    };

    input.oncancel = () => showToolips("Action canceled.");

    input.click();
  };

  return (
    <div className="settings">
      <SettingsCard name="General" settings={general} />
      <SettingsCard name="Appearance" settings={appearance} />
      <SettingsCard name="Editor" settings={editor} />
      <SettingsCard name="Keyboard Shortcuts" settings={keyboardShortcuts} />

      <div className="settings-card">
        <h2 className="heading">Storage</h2>

        <div className="settings-content">
          <div className="setting" onClick={deleteAllNote}>
            <p className="text">Delete All Notes</p>
            <button className="settings-btn warning">Delete</button>
          </div>

          <div className="setting" onClick={exportNotes}>
            <p className="text">Export All Notes</p>
            <button className="settings-btn warning">Export</button>
          </div>

          <div className="setting" onClick={importNotes}>
            <p className="text">Import Notes from File</p>
            <button className="settings-btn warning">Import</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
