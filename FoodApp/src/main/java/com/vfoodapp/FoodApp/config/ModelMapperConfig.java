package com.vfoodapp.FoodApp.config;


import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ModelMapperConfig {

    @Bean
    public ModelMapper modelMapper(){
        ModelMapper modelMapper = new ModelMapper();
        modelMapper.getConfiguration()
                .setFieldMatchingEnabled(true)
                .setFieldAccessLevel(org.modelmapper.config.Configuration.AccessLevel.PRIVATE)
                .setMatchingStrategy(MatchingStrategies.STANDARD);

        return modelMapper;
    }
}
/*What is this class for?
This class is used to configure ModelMapper in a Spring Boot application.
👉 ModelMapper helps you convert one object into another
Example:


UserEntity → UserDTO


ClaimDetailsModel → ClaimDetailsDTO


So instead of manually copying values, ModelMapper does it automatically.

📌 Full Code (for reference)
@Configuration
public class ModelMapperConfig {

    @Bean
    public ModelMapper modelMapper(){
        ModelMapper modelMapper = new ModelMapper();
        modelMapper.getConfiguration()
                .setFieldMatchingEnabled(true)
                .setFieldAccessLevel(org.modelmapper.config.Configuration.AccessLevel.PRIVATE)
                .setMatchingStrategy(MatchingStrategies.STANDARD);

        return modelMapper;
    }
}


🔹 Line-by-line Explanation

✅ @Configuration
@Configuration

📌 Meaning:


This tells Spring:

“This class contains configuration settings (beans).”



💡 In simple words:


Spring will read this class at startup


Any @Bean inside this class will be created and managed by Spring



✅ public class ModelMapperConfig
public class ModelMapperConfig {

📌 Meaning:


This is just a normal Java class


We usually name config classes ending with Config



🔹 @Bean – Very Important ⭐
@Bean
public ModelMapper modelMapper(){

📌 Meaning:


This method creates an object


Spring will:


Create it once


Store it in the Spring container


Give it wherever needed using @Autowired




💡 Without this:


You would have to write new ModelMapper() everywhere ❌


💡 With this:


Just write:


@Autowired
private ModelMapper modelMapper;


🔹 Creating ModelMapper Object
ModelMapper modelMapper = new ModelMapper();

📌 Meaning:


Creating a ModelMapper instance


Think like:

“I am creating a tool that copies data from one object to another”


🔹 getConfiguration()
modelMapper.getConfiguration()

📌 Meaning:


Accessing settings/options of ModelMapper


Like opening settings menu in a mobile 📱



🔹 setFieldMatchingEnabled(true)
.setFieldMatchingEnabled(true)

📌 Meaning:


Allows ModelMapper to match fields directly


Not only getters/setters


Example:
class UserDTO {
    private String name;
}

class UserEntity {
    private String name;
}

✔ Even if getters/setters are missing
✔ ModelMapper can still map fields
💡 Why useful?


Cleaner code


Less dependency on getters/setters



🔹 setFieldAccessLevel(PRIVATE)
.setFieldAccessLevel(
    org.modelmapper.config.Configuration.AccessLevel.PRIVATE
)

📌 Meaning:


Allows ModelMapper to access private variables


Example:
private String claimNumber;

✔ ModelMapper can still read/write it
✔ Even without public setters
💡 Without this:


Private fields might not be mapped ❌



🔹 setMatchingStrategy(MatchingStrategies.STANDARD)
.setMatchingStrategy(MatchingStrategies.STANDARD);

📌 Meaning:


Tells ModelMapper how strictly to match fields


Matching Strategies:
StrategyMeaningSTRICTNames must match exactlySTANDARD ✅Balanced (most commonly used)LOOSEVery flexible, may cause wrong mapping
Why STANDARD?


Safe


Avoids accidental wrong mappings


Best for production applications



🔹 return modelMapper;
return modelMapper;

📌 Meaning:


Returning the configured object


Spring stores it as a Bean



🔹 How You Use This in Other Classes
@Autowired
private ModelMapper modelMapper;

Then:
UserDTO dto = modelMapper.map(userEntity, UserDTO.class);

✔ No manual copying
✔ Clean code
✔ Less bugs

🔹 Real-Life Example (Very Simple)
🧑 Person fills a form
📄 DTO = Form data
🗄 Entity = Database object
➡ ModelMapper copies values automatically

🔹 Summary (One Look)
LinePurpose@ConfigurationMarks config class@BeanCreates Spring-managed objectnew ModelMapper()Create mappersetFieldMatchingEnabled(true)Match fields directlysetFieldAccessLevel(PRIVATE)Access private fieldsMatchingStrategies.STANDARDSafe matchingreturn modelMapperGive to Spring

If you want, next I can:


Show DTO ↔ Entity example


Explain STRICT vs STANDARD with real code


Explain why ModelMapper is used in Spring Boot projects


Just tell me 👍
*/
