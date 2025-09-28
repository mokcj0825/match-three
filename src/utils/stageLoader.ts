export interface StageData {
  stage: (string | null)[][];
}

export const loadStage = async (): Promise<StageData> => {
  try {
    const response = await fetch('/stage.json');
    if (!response.ok) {
      throw new Error(`Failed to load stage: ${response.statusText}`);
    }
    const stageData: StageData = await response.json();
    return stageData;
  } catch (error) {
    console.error('Error loading stage:', error);
    // Return a default stage if loading fails
    return {
      stage: Array(10).fill(null).map(() => Array(10).fill("slots"))
    };
  }
};
