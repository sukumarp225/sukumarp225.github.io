// Vinext calls process.exit immediately after prerendering. On Windows, let
// libuv finish closing its asynchronous handles before exiting successfully.
const exit = process.exit.bind(process);
if (process.platform === 'win32') {
  process.exit = (code) => {
    if (code !== undefined && Number(code) !== 0) return exit(code);
    setTimeout(() => exit(code), 500);
  };
}
process.argv = [process.argv[0], 'vinext', 'build'];
await import('vinext/../cli.js').catch(async (error) => {
  if (error.code !== 'ERR_PACKAGE_PATH_NOT_EXPORTED') throw error;
  await import('../node_modules/vinext/dist/cli.js');
});
