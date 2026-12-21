// =====================================================================
// Santipur Public School — Standalone Windows Desktop App Launcher
// Created by Sarkar Industries | Compiled offline via built-in csc.exe
//
// Embeds the full offline web bundle inside the .exe as a resource so
// Santipur-Timetable-Windows.exe works anywhere — even copied alone
// to a USB drive! Opens in a dedicated chromeless Edge/Chrome app
// window with persistent localStorage (spstt_state_v1).
// =====================================================================

using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Windows.Forms;

namespace SantipurTimetable
{
    static class Program
    {
        private const string APP_VERSION = "2026-27.13";

        [STAThread]
        static void Main()
        {
            try
            {
                string localBase = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "SantipurTimetable"
                );
                string appDir = Path.Combine(localBase, "app");
                string profileDir = Path.Combine(localBase, "profile");
                string verFile = Path.Combine(appDir, ".version");

                // Extract embedded offline web app bundle if missing or outdated
                bool needsExtract = !File.Exists(Path.Combine(appDir, "index.html"))
                    || !File.Exists(verFile)
                    || File.ReadAllText(verFile).Trim() != APP_VERSION;

                if (needsExtract)
                {
                    if (Directory.Exists(appDir))
                    {
                        try { Directory.Delete(appDir, true); } catch { }
                    }
                    Directory.CreateDirectory(appDir);

                    using (Stream res = Assembly.GetExecutingAssembly().GetManifestResourceStream("app_bundle.zip"))
                    {
                        if (res == null)
                            throw new Exception("Embedded web app bundle missing.");

                        string tempZip = Path.Combine(localBase, "bundle_tmp.zip");
                        Directory.CreateDirectory(localBase);
                        using (FileStream fs = File.Create(tempZip))
                        {
                            res.CopyTo(fs);
                        }
                        ZipFile.ExtractToDirectory(tempZip, appDir);
                        try { File.Delete(tempZip); } catch { }
                    }
                    File.WriteAllText(verFile, APP_VERSION);
                }

                // Prefer local index.html beside the exe if running inside the project folder
                string exeDir = AppDomain.CurrentDomain.BaseDirectory;
                string siblingIndex = Path.GetFullPath(Path.Combine(exeDir, "..", "index.html"));
                string targetHtml = File.Exists(siblingIndex)
                    ? siblingIndex
                    : Path.Combine(appDir, "index.html");

                string fileUri = new Uri(targetHtml).AbsoluteUri;
                Directory.CreateDirectory(profileDir);

                string browserExe = FindChromiumBrowser();
                if (browserExe != null)
                {
                    ProcessStartInfo psi = new ProcessStartInfo();
                    psi.FileName = browserExe;
                    psi.Arguments = string.Format(
                        "--app=\"{0}\" --window-size=1366,768 --user-data-dir=\"{1}\" --no-first-run --disable-features=TranslateUI",
                        fileUri,
                        profileDir
                    );
                    psi.UseShellExecute = false;
                    Process.Start(psi);
                }
                else
                {
                    // Fallback: open in default system browser
                    ProcessStartInfo psi = new ProcessStartInfo(fileUri);
                    psi.UseShellExecute = true;
                    Process.Start(psi);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Could not start Santipur Public School Timetable.\n\n" + ex.Message,
                    "Santipur Timetable — Sarkar Industries",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
            }
        }

        static string FindChromiumBrowser()
        {
            string[] candidates = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Microsoft\Edge\Application\msedge.exe")
            };
            foreach (string path in candidates)
            {
                if (File.Exists(path)) return path;
            }
            return null;
        }
    }
}
