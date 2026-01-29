import { usePlayerStore } from "@/store/player";
import Button from "@/components/ui/button";
import { useResourceStore } from "@/store/resource";
import ResourceUi from "@/components/ui/resource";
import { ResourceType, checkSubtractResources, subtractResources } from "@/types/resource";
import { MAX_PLAYER_LEVEL } from "@/types/level";

export default function PlayerInfoUi() {
  const playerState = usePlayerStore();
  const resourceState = useResourceStore();
  const levelUp = () => {
    const levelInfo = playerState.levelInfo;
    console.log(playerState.level, MAX_PLAYER_LEVEL);
    console.log(levelInfo);
    if (playerState.level >= MAX_PLAYER_LEVEL) {
      return;
    }
    if (!checkSubtractResources(resourceState.resources, levelInfo.levelUpCost ?? new Map<ResourceType, number>())) {
      return;
    }
    resourceState.setResources(subtractResources(resourceState.resources, levelInfo.levelUpCost ?? new Map<ResourceType, number>()));
    playerState.addLevel();
  };
  return (
    <div className="border-2 border-gray-300 rounded-md p-2">
      <h1>{playerState.level} / {MAX_PLAYER_LEVEL}</h1>
      <Button onClick={levelUp}>
        <p>Level Up</p>
        <ResourceUi resources={playerState.levelInfo?.levelUpCost ?? new Map<ResourceType, number>()} />
      </Button>
    </div>
  );
};
