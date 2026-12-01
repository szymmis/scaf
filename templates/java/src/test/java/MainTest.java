import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

import java.util.ArrayList;
import java.util.List;

public class MainTest {
    @Test
    public void testPartOne() {
        String input = """
{{INPUT_1}}""";
        assertEquals({{ANSWER_1}}, Main.partOne(new ArrayList<>(List.of(input.split("\n")))));
    }

//**scaf**|    @Test
//**scaf**|    public void testPartTwo() {
//**scaf**|        String input = """
//**scaf**|{{INPUT_2}}""";
//**scaf**|        assertEquals({{ANSWER_2}}, Main.partTwo(new ArrayList<>(List.of(input.split("\n")))));
//**scaf**|    }
}
