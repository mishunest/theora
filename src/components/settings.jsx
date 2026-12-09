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
    notify();
  };

  const handleSwitchChange = (e) => {
    const property = e.target.dataset.name;
    const update = e.target.checked;

    settings.value = { ...settings.value, [property]: { type: "switch", value: update } };
    notify();
  };

  const handleColorChange = (e) => {
    const property = e.target.name;
    const update = e.target.value;

    settings.value = { ...settings.value, [property]: { type: "color", value: update } };
    notify();
  };

  const handleSelectChange = (e) => {
    const property = e.target.name;
    const update = e.target.value;
    const options = settings.value[property].options;

    settings.value = { ...settings.value, [property]: { type: "select", value: update, options } };
    notify();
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
    showDialog("Delete All Notes", "Do You really Want to Delete All Notes").then(
      async (action) => {
        if (action !== "ok") return;

        const [_, error] = await safeRun(
          async () => await deleteAllNotesDB(),
          "Failed to Delete Notes.",
        );

        if (!error) showToolips("Notes Deleted Sucessfully");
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
      link.download = "vnotes-backup.json";

      document.body.appendChild(link);
      link.click();

      // Clean Up
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });

    if (!error) showToolips("Notes Exported Successfully.");
  };

  const importNotes = async () => {
    const [data, error] = await safeRun(async () => {
      const fileOptions = {
        type: [
          {
            description: "Import VNotes Database Backup",
            accept: {
              "application/json": [".json"],
            },
          },
        ],
        multiple: false,
      };

      const [fileHandle] = await window.showOpenFilePicker(fileOptions);

      const file = await fileHandle.getFile();

      await importDatabase(file);
    }, "Error While Opening File Manager");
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
            <p className="text">Export All Note</p>
            <button className="settings-btn warning">Export</button>
          </div>

          <div className="setting" onClick={importNotes}>
            <p className="text">Import Notes by File</p>
            <button className="settings-btn warning">Import</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
