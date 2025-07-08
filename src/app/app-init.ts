export function appInitializer(): () => Promise<void> {
  return () => {
    return new Promise((resolve) => {
      console.log('🔥 App initializer running before everything...');
      // Simulate some async task
      setTimeout(() => {
        // Do any pre-initialization logic here
        resolve();
      }, 1000);
    });
  };
}